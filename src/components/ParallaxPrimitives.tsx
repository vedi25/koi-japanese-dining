import { useRef, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ResilientImage } from './ResilientImage';

const CINEMA_SPRING = {
  stiffness: 110,
  damping: 26,
  mass: 0.45,
};

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

type RevealClipDirection = 'none' | 'up' | 'left' | 'right' | 'center';

const CLIP_INITIAL_MAP: Record<Exclude<RevealClipDirection, 'none'>, string> = {
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(10% 10% 10% 10%)',
};

interface ParallaxImageFrameProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  /** Vertical drift range in percentage (e.g., 7 drifts from -7% to +7%). Negative inverts direction. */
  drift?: number;
  /** Subtle scroll-linked zoom range [start, end]. */
  scaleRange?: [number, number];
  /** Optional editorial clip-path entrance reveal. */
  revealClip?: RevealClipDirection;
  /** Optional slow warm lantern light sheen sweeping softly across the photograph. */
  ambientLight?: boolean;
  /** Additional classes for the outer mask container. */
  className?: string;
  /** Additional classes for the inner <img> element (e.g., hover scale). */
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  children?: ReactNode;
}

export function ParallaxImageFrame({
  src,
  alt,
  fallbackLabel,
  drift = 6,
  scaleRange = [1.06, 1.0],
  revealClip = 'none',
  ambientLight = false,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  children,
}: ParallaxImageFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(outerRef, { once: true, amount: 0.14 });

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, CINEMA_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [`${-drift}%`, `${drift}%`]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.55, 1],
    [scaleRange[0], scaleRange[1], scaleRange[0] * 0.995]
  );

  const shouldClip = revealClip !== 'none' && !prefersReducedMotion;

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      {/* Separate entrance clip wrapper so it never collides with scroll-linked y/scale */}
      <motion.div
        initial={
          shouldClip
            ? { clipPath: CLIP_INITIAL_MAP[revealClip], opacity: 0.85 }
            : false
        }
        animate={
          shouldClip
            ? isInView
              ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
              : undefined
            : undefined
        }
        transition={{ duration: 1.05, ease: CINEMA_EASE }}
        className="relative h-full w-full will-change-[clip-path]"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y, scale }}
          className="h-[118%] w-full -mt-[9%] will-change-transform"
        >
          <ResilientImage
            src={src}
            alt={alt}
            loading={loading}
            fallbackLabel={fallbackLabel}
            className={`h-full w-full object-cover object-center ${imgClassName}`}
          />
        </motion.div>

        {ambientLight && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="lantern-sheen pointer-events-none absolute inset-0"
          />
        )}

        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxTextDriftProps {
  children: ReactNode;
  /** Distance in pixels to travel vertically over viewport scroll. */
  offset?: number;
  className?: string;
}

export function ParallaxTextDrift({
  children,
  offset = 18,
  className = '',
}: ParallaxTextDriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, CINEMA_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.14 });

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: 0.85,
        delay,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedTextRevealProps {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Cinematic masked line-by-line typography reveal where each line glides upward
 * from behind an overflow clip mask.
 */
export function MaskedTextReveal({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.11,
}: MaskedTextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className={`block overflow-hidden pb-1 ${lineClassName}`}>
          <motion.span
            className="block will-change-transform"
            initial={prefersReducedMotion ? false : { y: '108%', opacity: 0.01 }}
            animate={
              isInView || prefersReducedMotion ? { y: 0, opacity: 1 } : undefined
            }
            transition={{
              duration: 0.92,
              delay: delay + index * stagger,
              ease: CINEMA_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

interface AnimatedFineLineProps {
  className?: string;
  delay?: number;
  origin?: 'left' | 'center' | 'right';
}

export function AnimatedFineLine({
  className = 'h-px w-full bg-[#F3EDE4]/12',
  delay = 0.05,
  origin = 'left',
}: AnimatedFineLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const originClass =
    origin === 'center'
      ? 'origin-center'
      : origin === 'right'
        ? 'origin-right'
        : 'origin-left';

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.4 }}
      animate={isInView || prefersReducedMotion ? { scaleX: 1, opacity: 1 } : undefined}
      transition={{ duration: 0.95, delay, ease: CINEMA_EASE }}
      className={`${originClass} will-change-transform ${className}`}
    />
  );
}

interface KanjiWatermarkProps {
  character: string;
  className?: string;
  drift?: number;
}

/**
 * Large, whisper-quiet vertical Japanese calligraphy accent that drifts
 * with scroll parallax behind editorial sections.
 */
export function KanjiWatermark({
  character,
  className = '',
  drift = 28,
}: KanjiWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, CINEMA_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [-drift, drift]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <motion.span
        style={prefersReducedMotion ? undefined : { y }}
        className="block font-jp font-light leading-none will-change-transform"
        lang="ja"
      >
        {character}
      </motion.span>
    </div>
  );
}
