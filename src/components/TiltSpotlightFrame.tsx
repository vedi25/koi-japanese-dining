import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface TiltSpotlightFrameProps {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  maxTilt?: number;
}

/**
 * Adds subtle 3D pointer tilt and a soft gold/burgundy radial spotlight
 * without conflicting with inner scroll-linked parallax transforms.
 */
export function TiltSpotlightFrame({
  children,
  className = '',
  cursorLabel,
  maxTilt = 3.5,
}: TiltSpotlightFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [hovered, setHovered] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const smoothX = useSpring(normX, { stiffness: 190, damping: 24, mass: 0.55 });
  const smoothY = useSpring(normY, { stiffness: 190, damping: 24, mass: 0.55 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(197, 162, 103, 0.16), rgba(110, 36, 49, 0.06) 44%, transparent 74%)`;

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const active = finePointer && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!active || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spotX.set(x);
    spotY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    if (!active) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <div style={active ? { perspective: 1200 } : undefined} className={className}>
      <motion.div
        ref={frameRef}
        data-cursor={cursorLabel}
        onMouseMove={active ? handleMouseMove : undefined}
        onMouseEnter={active ? handleMouseEnter : undefined}
        onMouseLeave={active ? handleMouseLeave : undefined}
        style={
          active
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="relative h-full group will-change-transform"
      >
        {children}

        {active && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-none absolute inset-0 z-10"
          />
        )}
      </motion.div>
    </div>
  );
}
