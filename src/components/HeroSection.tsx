import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurant';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  ready: boolean;
  onReserveClick: () => void;
  onMenuClick: () => void;
  onStoryClick: () => void;
}

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  ready,
  onReserveClick,
  onMenuClick,
  onStoryClick,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sakeCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [finePointer, setFinePointer] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const pointerInteractive = finePointer && !prefersReducedMotion;

  // Scroll-driven depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const mediaY = useTransform(smoothScroll, [0, 1], ['0%', '22%']);
  const mediaScale = useTransform(smoothScroll, [0, 1], [1.03, 1.15]);
  const mediaOpacity = useTransform(smoothScroll, [0.48, 1], [1, 0.52]);

  const copyY = useTransform(smoothScroll, [0, 1], ['0%', '-15%']);
  const copyOpacity = useTransform(smoothScroll, [0, 0.65], [1, 0]);
  const whisperOpacity = useTransform(smoothScroll, [0, 0.35], [1, 0]);

  const insetY = useTransform(smoothScroll, [0, 1], ['0%', '-30%']);
  const insetOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0]);
  const kanjiY = useTransform(smoothScroll, [0, 1], ['0%', '38%']);

  // Mouse-driven warm golden spotlight (zero React re-renders)
  const spotRawX = useMotionValue(0);
  const spotRawY = useMotionValue(0);
  const spotX = useSpring(spotRawX, { stiffness: 95, damping: 24, mass: 0.5 });
  const spotY = useSpring(spotRawY, { stiffness: 95, damping: 24, mass: 0.5 });

  const heroSpotlight = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(214, 185, 132, 0.14), rgba(110, 36, 49, 0.05) 45%, transparent 74%)`;

  // Layered micro-parallax on main sushi photograph
  const heroNormX = useMotionValue(0);
  const heroNormY = useMotionValue(0);
  const smoothHeroX = useSpring(heroNormX, { stiffness: 80, damping: 26, mass: 0.6 });
  const smoothHeroY = useSpring(heroNormY, { stiffness: 80, damping: 26, mass: 0.6 });

  const bgShiftX = useTransform(smoothHeroX, [-0.5, 0.5], [12, -12]);
  const bgShiftY = useTransform(smoothHeroY, [-0.5, 0.5], [8, -8]);

  // Floating sake card subtle 3D spring tilt
  const cardNormX = useMotionValue(0);
  const cardNormY = useMotionValue(0);
  const smoothCardX = useSpring(cardNormX, { stiffness: 180, damping: 22, mass: 0.5 });
  const smoothCardY = useSpring(cardNormY, { stiffness: 180, damping: 22, mass: 0.5 });

  const cardRotateX = useTransform(smoothCardY, [-0.5, 0.5], [7, -7]);
  const cardRotateY = useTransform(smoothCardX, [-0.5, 0.5], [-7, 7]);
  const cardImgX = useTransform(smoothCardX, [-0.5, 0.5], [5, -5]);
  const cardImgY = useTransform(smoothCardY, [-0.5, 0.5], [4, -4]);

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!pointerInteractive || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spotRawX.set(x);
    spotRawY.set(y);
    heroNormX.set(x / rect.width - 0.5);
    heroNormY.set(y / rect.height - 0.5);

    if (!spotlightActive) setSpotlightActive(true);
  };

  const handleHeroMouseLeave = () => {
    setSpotlightActive(false);
    heroNormX.set(0);
    heroNormY.set(0);
    cardNormX.set(0);
    cardNormY.set(0);
  };

  const handleCardMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!pointerInteractive || !sakeCardRef.current) return;
    const rect = sakeCardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    cardNormX.set(nx);
    cardNormY.set(ny);
  };

  const handleCardMouseLeave = () => {
    cardNormX.set(0);
    cardNormY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={pointerInteractive ? handleHeroMouseMove : undefined}
      onMouseLeave={pointerInteractive ? handleHeroMouseLeave : undefined}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end md:justify-center bg-[#0E0D0C]"
    >
      {/* Background Cinematic Sushi Photograph (Scroll Parallax Layer) */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: mediaY, scale: mediaScale, opacity: mediaOpacity }
        }
        className="absolute inset-0 will-change-transform"
      >
        {/* Subtle Opposite Mouse Micro-Parallax Layer */}
        <motion.div
          style={pointerInteractive ? { x: bgShiftX, y: bgShiftY } : undefined}
          className="h-[106%] w-[106%] -ml-[3%] -mt-[3%] will-change-transform"
        >
          {/* Opening Entrance Scale & Fade Layer */}
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.72 }}
            animate={ready || prefersReducedMotion ? { scale: 1, opacity: 1 } : undefined}
            transition={{ duration: 1.85, ease: CINEMA_EASE }}
            className="h-full w-full will-change-transform"
          >
            <ResilientImage
              src={RESTAURANT_IMAGES.heroOmakase}
              alt="Bluefin otoro nigiri glazed with nikiri soy on a hand-thrown black ceramic plate along a dark cedar sushi counter"
              loading="eager"
              decoding="sync"
              fallbackLabel="KŌI"
              className="h-full w-full object-cover object-[70%_50%] md:object-[62%_center] brightness-[1.09] contrast-[1.05]"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Balanced Scrims: Dark Left Anchor, Luminous Right-Side Sushi */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/88 via-[#0E0D0C]/42 to-[#0E0D0C]/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-transparent to-[#0E0D0C]/36"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_50%,rgba(197,162,103,0.12),transparent_52%)]"
        aria-hidden="true"
      />

      {/* Mouse-Following Warm Golden Spotlight */}
      {pointerInteractive && (
        <motion.div
          aria-hidden="true"
          style={{ background: heroSpotlight }}
          animate={{ opacity: spotlightActive ? 1 : 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 z-[4]"
        />
      )}

      {/* Subtle Warm Lantern Light Sheen */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="lantern-sheen pointer-events-none absolute inset-0 z-[4] opacity-55"
        />
      )}

      {/* Subtle Vertical Japanese Calligraphy Watermark */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: kanjiY, opacity: copyOpacity }}
        className="pointer-events-none select-none hidden md:flex flex-col items-center gap-3 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-[6] will-change-transform"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-[#C5A267]/50" />
        <span
          className="font-jp font-light text-base lg:text-lg text-[#F3EDE4]/24 tracking-[0.45em]"
          style={{ writingMode: 'vertical-rl' }}
          lang="ja"
        >
          一期一会
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-[#C5A267]/50 to-transparent" />
      </motion.div>

      {/* Foreground Balanced Editorial Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16 pt-28 pb-28 md:pt-32 md:pb-24 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-10">
          {/* Left Column: Cinematic Headline & Actions */}
          <div className="lg:col-span-7 max-w-2xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              animate={ready || prefersReducedMotion ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.72, delay: 0.08, ease: CINEMA_EASE }}
              className="flex items-center gap-4 mb-7"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={ready || prefersReducedMotion ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.85, delay: 0.14, ease: CINEMA_EASE }}
                className="h-px w-10 origin-left bg-[#C5A267]/85"
                aria-hidden="true"
              />
              <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                Seasonal Edomae Omakase · West Village
              </p>
            </motion.div>

            <h1 className="font-editorial-serif font-normal text-[#F3EDE4] leading-[1.0] tracking-[-0.02em] text-[clamp(3.15rem,6.6vw,5.75rem)]">
              <span className="block overflow-hidden pb-1">
                <span className="inline-flex flex-wrap gap-x-[0.26em]">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={prefersReducedMotion ? false : { y: '112%', opacity: 0.01 }}
                    animate={
                      ready || prefersReducedMotion ? { y: 0, opacity: 1 } : undefined
                    }
                    transition={{ duration: 0.92, delay: 0.16, ease: CINEMA_EASE }}
                  >
                    An Art
                  </motion.span>
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={prefersReducedMotion ? false : { y: '112%', opacity: 0.01 }}
                    animate={
                      ready || prefersReducedMotion ? { y: 0, opacity: 1 } : undefined
                    }
                    transition={{ duration: 0.96, delay: 0.28, ease: CINEMA_EASE }}
                  >
                    Beyond
                  </motion.span>
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block italic text-[#F3EDE4] will-change-transform"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { y: '112%', opacity: 0.01, scale: 0.985 }
                  }
                  animate={
                    ready || prefersReducedMotion
                      ? { y: 0, opacity: 1, scale: 1 }
                      : undefined
                  }
                  transition={{ duration: 1.0, delay: 0.42, ease: CINEMA_EASE }}
                >
                  Taste<span className="text-[#C5A267] not-italic">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.85, delay: 0.54, ease: CINEMA_EASE }}
              className="mt-7 max-w-md text-[15.5px] md:text-[17px] leading-[1.72] text-[#C8C0B5] font-normal"
            >
              A journey through the finest expressions of Japanese cuisine.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.82, delay: 0.66, ease: CINEMA_EASE }}
              className="mt-11 flex flex-wrap items-center gap-7"
            >
              <MagneticButton strength={0.3} maxOffset={11}>
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="btn-silk btn-silk-burgundy inline-flex items-center justify-center min-h-[50px] px-9 py-3.5 text-[12.5px] tracking-[0.12em] whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
                >
                  Reserve a Table
                </button>
              </MagneticButton>

              <MagneticButton strength={0.22} maxOffset={7}>
                <button
                  type="button"
                  onClick={onMenuClick}
                  className="group relative inline-flex items-center gap-2 min-h-[44px] text-[12.5px] tracking-[0.1em] text-[#F3EDE4]/95 hover:text-[#D6B984] whitespace-nowrap transition-colors duration-300 pb-1.5 focus-visible:outline-none focus-visible:text-[#C5A267]"
                >
                  <span className="relative">
                    Explore Menu
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-1 -bottom-0.5 h-4 bg-gradient-to-r from-transparent via-[#C5A267]/18 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </span>
                  <ArrowDownRight
                    className="w-4 h-4 stroke-[1.4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:translate-y-0.5 group-hover:text-[#C5A267]"
                    aria-hidden="true"
                  />
                  {/* Resting Hairline + Animated Gold Highlight Sweep */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-[#F3EDE4]/28"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#C5A267] via-[#F3EDE4] to-[#C5A267] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={onStoryClick}
                className="inline-flex items-center min-h-[44px] text-[12.5px] tracking-[0.1em] text-[#B4ABA0] hover:text-[#F3EDE4] whitespace-nowrap transition-colors duration-200"
              >
                Discover Our Story
              </button>
            </motion.div>
          </div>

          {/* Right Column: Balanced Floating Sake Photography Card with 3D Tilt & Gold Border Reflection */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: insetY, opacity: insetOpacity }}
            className="hidden lg:flex lg:col-span-5 justify-end pr-6 xl:pr-12 pt-20 xl:pt-28 will-change-transform"
          >
            <div style={pointerInteractive ? { perspective: 950 } : undefined}>
              <motion.div
                ref={sakeCardRef}
                data-cursor="DISCOVER"
                onMouseMove={pointerInteractive ? handleCardMouseMove : undefined}
                onMouseLeave={pointerInteractive ? handleCardMouseLeave : undefined}
                initial={
                  prefersReducedMotion
                    ? false
                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.45 }
                }
                animate={
                  ready || prefersReducedMotion
                    ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                    : undefined
                }
                transition={{ duration: 1.18, delay: 0.68, ease: CINEMA_EASE }}
                style={
                  pointerInteractive
                    ? {
                        rotateX: cardRotateX,
                        rotateY: cardRotateY,
                        transformStyle: 'preserve-3d',
                      }
                    : undefined
                }
                onClick={() => {
                  const target = document.getElementById('experience');
                  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const target = document.getElementById('experience');
                    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                aria-label="Explore evening sake service and dining experience"
                className={`group relative w-48 xl:w-56 p-px overflow-hidden bg-[#C5A267]/28 shadow-[0_28px_64px_rgba(0,0,0,0.62)] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267] will-change-transform ${
                  !prefersReducedMotion ? 'gold-border-reflection' : ''
                }`}
              >
                <div className="relative z-10 bg-[#0E0D0C]/92 p-2">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#151312]">
                    <motion.div
                      style={
                        pointerInteractive ? { x: cardImgX, y: cardImgY } : undefined
                      }
                      className="h-[108%] w-[108%] -ml-[4%] -mt-[4%] will-change-transform"
                    >
                      <ResilientImage
                        src={RESTAURANT_IMAGES.gallerySake}
                        alt="Artisanal Junmai Daiginjo sake service poured in warm lantern light"
                        loading="eager"
                        fallbackLabel="KŌI"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </motion.div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-0.5 text-[10px] tracking-[0.18em] text-[#C5A267]/90">
                    <span>Tonight’s Pour</span>
                    <span className="font-jp" lang="ja">
                      純米大吟醸
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Editorial Bottom Frame Whispers */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: whisperOpacity }}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={ready || prefersReducedMotion ? { opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay: 0.78 }}
        className="absolute inset-x-0 bottom-7 z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 flex items-end justify-between pointer-events-none"
      >
        <p className="hidden md:block text-[11.5px] tracking-[0.1em] text-[#B4ABA0]/80 tabular-nums">
          Evening seatings · 5:45 PM &amp; 8:30 PM
        </p>

        <a
          href="#story"
          aria-label="Scroll to our philosophy"
          className="pointer-events-auto mx-auto md:mx-0 flex flex-col items-center gap-2.5 text-[#B4ABA0] hover:text-[#F3EDE4] transition-colors"
        >
          <span className="text-[11px] tracking-[0.26em]">Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-[#F3EDE4]/18">
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: ['-100%', '220%'] }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-x-0 top-0 h-1/2 bg-[#C5A267]"
            />
          </span>
        </a>

        <p className="hidden md:block text-[11.5px] tracking-[0.1em] text-[#B4ABA0]/80">
          Ten seats · Monolithic hinoki counter
        </p>
      </motion.div>
    </section>
  );
}
