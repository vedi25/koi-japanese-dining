import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

type CursorMode = 'default' | 'interactive' | 'label' | 'hidden';

interface CursorSnapshot {
  visible: boolean;
  mode: CursorMode;
  label: string;
  pressed: boolean;
}

const INITIAL_SNAPSHOT: CursorSnapshot = {
  visible: false,
  mode: 'default',
  label: '',
  pressed: false,
};

const FORM_FIELD_SELECTOR =
  'input, select, textarea, [contenteditable="true"], [data-cursor="native"]';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"]';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursor, setCursor] = useState<CursorSnapshot>(INITIAL_SNAPSHOT);

  // Guard refs ensure React only re-renders when mode, label, visibility, or press changes
  const snapshotRef = useRef<CursorSnapshot>(INITIAL_SNAPSHOT);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  // Crisp inner dot tracks pointer tightly
  const dotX = useSpring(rawX, { stiffness: 680, damping: 36, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 680, damping: 36, mass: 0.2 });

  // Outer gold ring trails smoothly behind
  const ringX = useSpring(rawX, { stiffness: 200, damping: 24, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 200, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setEnabled(finePointer.matches);
    syncPointer();

    finePointer.addEventListener('change', syncPointer);
    return () => finePointer.removeEventListener('change', syncPointer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      document.documentElement.removeAttribute('data-custom-cursor');
      return;
    }

    document.documentElement.setAttribute('data-custom-cursor', 'active');

    const commit = (partial: Partial<CursorSnapshot>) => {
      const prev = snapshotRef.current;
      const next: CursorSnapshot = {
        visible: partial.visible ?? prev.visible,
        mode: partial.mode ?? prev.mode,
        label: partial.label ?? prev.label,
        pressed: partial.pressed ?? prev.pressed,
      };

      if (
        prev.visible === next.visible &&
        prev.mode === next.mode &&
        prev.label === next.label &&
        prev.pressed === next.pressed
      ) {
        return;
      }

      snapshotRef.current = next;
      setCursor(next);
    };

    const resolveTarget = (target: Element | null) => {
      if (!target) {
        commit({ mode: 'default', label: '' });
        return;
      }

      if (target.closest(FORM_FIELD_SELECTOR)) {
        commit({ mode: 'hidden', label: '' });
        return;
      }

      const labeledEl = target.closest('[data-cursor]');
      const rawLabel = labeledEl?.getAttribute('data-cursor')?.trim() ?? '';
      if (rawLabel && rawLabel.toLowerCase() !== 'native') {
        commit({ mode: 'label', label: rawLabel.toUpperCase() });
        return;
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        commit({ mode: 'interactive', label: '' });
        return;
      }

      commit({ mode: 'default', label: '' });
    };

    const onMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      lastPointRef.current = { x: event.clientX, y: event.clientY };

      if (!snapshotRef.current.visible) {
        commit({ visible: true });
      }

      resolveTarget(event.target instanceof Element ? event.target : null);
    };

    const onScroll = () => {
      const pt = lastPointRef.current;
      if (!pt || !snapshotRef.current.visible) return;
      const el = document.elementFromPoint(pt.x, pt.y);
      resolveTarget(el);
    };

    const onMouseLeave = () => commit({ visible: false, pressed: false });
    const onMouseEnter = () => commit({ visible: true });
    const onMouseDown = () => commit({ pressed: true });
    const onMouseUp = () => commit({ pressed: false });

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });

    return () => {
      document.documentElement.removeAttribute('data-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [enabled, prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) return null;

  const isVisible = cursor.visible && cursor.mode !== 'hidden';
  const isLabel = cursor.mode === 'label';
  const isInteractive = cursor.mode === 'interactive';

  const ringSize = isLabel ? 84 : isInteractive ? 54 : 36;
  const ringScale = cursor.pressed ? (isLabel ? 0.92 : 0.84) : 1;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* Trailing Outer Gold & Ivory Ring / Contextual Label Badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        className="pointer-events-none fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: isVisible ? 1 : 0,
            scale: ringScale,
            backgroundColor: isLabel
              ? 'rgba(14, 13, 12, 0.78)'
              : isInteractive
                ? 'rgba(197, 162, 103, 0.08)'
                : 'rgba(14, 13, 12, 0)',
            borderColor: isLabel
              ? 'rgba(197, 162, 103, 0.85)'
              : isInteractive
                ? 'rgba(243, 237, 228, 0.72)'
                : 'rgba(197, 162, 103, 0.62)',
          }}
          transition={{
            width: { type: 'spring', stiffness: 300, damping: 26 },
            height: { type: 'spring', stiffness: 300, damping: 26 },
            scale: { type: 'spring', stiffness: 420, damping: 28 },
            opacity: { duration: 0.18 },
            backgroundColor: { duration: 0.22 },
            borderColor: { duration: 0.22 },
          }}
          className={`flex items-center justify-center rounded-full border ${
            isLabel ? 'backdrop-blur-md shadow-[0_0_24px_rgba(197,162,103,0.18)]' : ''
          }`}
        >
          <AnimatePresence mode="wait">
            {isLabel && cursor.label && (
              <motion.span
                key={cursor.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[10px] font-medium tracking-[0.2em] text-[#F3EDE4] whitespace-nowrap select-none"
              >
                {cursor.label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Small Central Ivory/Gold Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
        }}
        className="pointer-events-none fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div
          animate={{
            opacity: isVisible && !isLabel ? 1 : 0,
            scale: cursor.pressed ? 0.65 : isInteractive ? 0.55 : 1,
            backgroundColor: isInteractive ? '#C5A267' : '#F3EDE4',
          }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="h-1.5 w-1.5 rounded-full"
        />
      </motion.div>
    </div>
  );
}
