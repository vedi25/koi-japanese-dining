import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface SectionTransitionProps {
  japaneseMark?: string;
  subtitle?: string;
  /** Direction of the organic sumi-e ink brush flourish. */
  variant?: 'wave' | 'sweep';
}

export function SectionTransition({
  japaneseMark,
  subtitle,
  variant = 'wave',
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.45,
  });

  const pathLength = useTransform(smoothProgress, [0.06, 0.58], [0, 1]);
  const lineScaleX = useTransform(smoothProgress, [0.05, 0.48, 0.95], [0.18, 1, 0.65]);
  const opacity = useTransform(smoothProgress, [0.05, 0.42, 0.95], [0.18, 1, 0.3]);
  const markY = useTransform(smoothProgress, [0, 1], [12, -12]);
  const mistScale = useTransform(smoothProgress, [0.1, 0.55, 0.95], [0.85, 1.05, 0.92]);

  const brushPath =
    variant === 'wave'
      ? 'M 0 18 C 180 6, 360 30, 560 18 C 720 8, 860 28, 1080 16 C 1220 9, 1340 24, 1440 18'
      : 'M 0 22 C 260 24, 480 8, 720 18 C 960 28, 1200 10, 1440 16';

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center py-8 md:py-11 overflow-hidden bg-[#0E0D0C]"
      aria-hidden="true"
    >
      {/* Subtle Sumi-e Ink Wash Horizon Bleed */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scaleX: mistScale, opacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-[radial-gradient(ellipse_52%_50%_at_50%_50%,rgba(110,36,49,0.14),rgba(197,162,103,0.05)_48%,transparent_78%)] will-change-transform"
      />

      {/* Organic Ink Brush Stroke SVG Path */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 h-9 w-full max-w-[1440px] px-4 opacity-50"
      >
        <defs>
          <linearGradient id={`ink-grad-${japaneseMark ?? 'sep'}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(197,162,103,0)" />
            <stop offset="28%" stopColor="rgba(197,162,103,0.34)" />
            <stop offset="50%" stopColor="rgba(243,237,228,0.42)" />
            <stop offset="72%" stopColor="rgba(110,36,49,0.52)" />
            <stop offset="100%" stopColor="rgba(197,162,103,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d={brushPath}
          fill="none"
          stroke={`url(#ink-grad-${japaneseMark ?? 'sep'})`}
          strokeWidth="1.2"
          strokeLinecap="round"
          style={prefersReducedMotion ? undefined : { pathLength }}
        />
      </svg>

      {/* Architectural Gold Hairline Rule */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scaleX: lineScaleX, opacity }}
        className="h-px w-full max-w-[1440px] origin-center bg-gradient-to-r from-transparent via-[#C5A267]/30 to-transparent will-change-transform"
      />

      {/* Animated Japanese Character Seal & Whisper */}
      {japaneseMark && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: markY, opacity }}
          className="absolute flex items-center gap-3 bg-[#0E0D0C] px-5 py-1 will-change-transform"
        >
          <span className="h-px w-4 bg-[#C5A267]/45" />
          <div className="flex flex-col items-center">
            <span className="font-jp text-[13px] md:text-[15px] tracking-[0.28em] text-[#C5A267]/90 leading-none">
              {japaneseMark}
            </span>
            {subtitle && (
              <span className="mt-1 text-[9px] uppercase tracking-[0.28em] text-[#B4ABA0]/65 leading-none">
                {subtitle}
              </span>
            )}
          </div>
          <span className="h-px w-4 bg-[#C5A267]/45" />
        </motion.div>
      )}
    </div>
  );
}
