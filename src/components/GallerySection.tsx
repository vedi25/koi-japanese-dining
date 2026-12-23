import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/restaurant';
import {
  AnimatedFineLine,
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxImageFrame,
  ParallaxTextDrift,
} from './ParallaxPrimitives';
import { ResilientImage } from './ResilientImage';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

const PLATE_MARKS = ['間', '酒', '技', '室', '茶'] as const;

const CLIP_DIRECTIONS = ['left', 'up', 'center', 'right', 'up'] as const;

interface ExhibitionTileProps {
  photo: GalleryPhoto;
  index: number;
  drift: number;
  pointerInteractive: boolean;
  onSelect: () => void;
}

function ExhibitionTile({
  photo,
  index,
  drift,
  pointerInteractive,
  onSelect,
}: ExhibitionTileProps) {
  const tileRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  // Per-plate independent motion values (zero React re-renders on mousemove)
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const springCfg = { stiffness: 185, damping: 24, mass: 0.5 };
  const smoothX = useSpring(normX, springCfg);
  const smoothY = useSpring(normY, springCfg);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.4, -3.4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.4, 3.4]);
  const imgOffsetX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const imgOffsetY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const goldReflection = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(214, 185, 132, 0.2), rgba(110, 36, 49, 0.06) 46%, transparent 74%)`;

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (!pointerInteractive || !tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spotX.set(x);
    spotY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    if (!pointerInteractive) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
  };

  const clipDir = CLIP_DIRECTIONS[index % CLIP_DIRECTIONS.length];
  const plateMark = PLATE_MARKS[index % PLATE_MARKS.length];

  return (
    <EditorialReveal
      delay={index * 0.075}
      y={28}
      className="h-full"
    >
      <div
        style={pointerInteractive ? { perspective: 1100 } : undefined}
        className="relative h-full"
      >
        <motion.button
          ref={tileRef}
          type="button"
          onClick={onSelect}
          onMouseMove={pointerInteractive ? handleMouseMove : undefined}
          onMouseEnter={pointerInteractive ? handleMouseEnter : undefined}
          onMouseLeave={pointerInteractive ? handleMouseLeave : undefined}
          data-cursor="EXPLORE"
          aria-label={`Open gallery image: ${photo.title}`}
          style={
            pointerInteractive
              ? {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
              : undefined
          }
          className={`group relative block w-full overflow-hidden bg-[#141210] border border-[#F3EDE4]/8 hover:border-[#C5A267]/45 text-left transition-colors duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267] will-change-transform ${photo.aspectClass}`}
        >
          {/* Inner Mouse Micro-Parallax Shift Layer (Separate from Scroll Parallax) */}
          <motion.div
            style={pointerInteractive ? { x: imgOffsetX, y: imgOffsetY } : undefined}
            className="h-[103%] w-[103%] -ml-[1.5%] -mt-[1.5%] will-change-transform"
          >
            <ParallaxImageFrame
              src={photo.src}
              alt={photo.alt}
              fallbackLabel={photo.title}
              drift={drift}
              scaleRange={[1.08, 1.0]}
              revealClip={clipDir}
              ambientLight={index === 0 || index === 3}
              loading="lazy"
              className="h-full w-full"
              imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          </motion.div>

          {/* Cursor-Following Warm Golden Light Reflection */}
          {pointerInteractive && (
            <motion.div
              aria-hidden="true"
              style={{ background: goldReflection }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-10"
            />
          )}

          {/* Editorial Scrim Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B0A09]/92 via-[#0B0A09]/26 to-[#0B0A09]/12 opacity-80 md:opacity-45 md:group-hover:opacity-95 md:group-focus-visible:opacity-95 transition-opacity duration-500"
          />

          {/* Fine Inner Gold Exhibition Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 md:inset-4 z-20 border border-[#C5A267]/0 transition-colors duration-500 group-hover:border-[#C5A267]/35 group-focus-visible:border-[#C5A267]/45"
          />

          {/* Architectural Corner Ticks (Museum Plate Framing) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-3.5 w-3.5 border-t border-l border-[#C5A267]/45 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:top-2.5 group-hover:left-2.5 group-hover:border-[#C5A267]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 right-3.5 z-20 h-3.5 w-3.5 border-b border-r border-[#C5A267]/45 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bottom-2.5 group-hover:right-2.5 group-hover:border-[#C5A267]"
          />

          {/* Top-Left Plate Number & Subtle Kanji Mark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-6 z-20 flex items-center gap-2.5 text-[10.5px] tracking-[0.22em] text-[#F3EDE4]/80 md:opacity-75 md:group-hover:opacity-100 transition-opacity duration-300"
          >
            <span className="font-editorial-serif text-xs text-[#C5A267] tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-4 bg-[#C5A267]/50" />
            <span className="font-jp tracking-[0.14em]" lang="ja">
              {plateMark}
            </span>
          </div>

          {/* Bottom Editorial Caption & Hover Reveal */}
          <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 md:p-8 flex flex-col gap-2">
            <div className="flex items-end justify-between gap-4">
              <div className="md:translate-y-2 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="block text-[10.5px] tracking-[0.18em] text-[#C5A267] uppercase">
                  {photo.subtitle}
                </span>
                <h3 className="mt-1 font-editorial-serif text-xl sm:text-2xl md:text-[27px] text-[#F3EDE4] font-normal leading-tight">
                  {photo.title}
                </h3>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#C5A267]/0 text-[#F3EDE4]/70 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:border-[#C5A267]/55 md:group-hover:text-[#C5A267] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[1.4]" />
              </span>
            </div>

            {/* Subtle Gold Hairline Sweep Under Title */}
            <div className="hidden md:block overflow-hidden">
              <span
                aria-hidden="true"
                className="block h-px w-full bg-gradient-to-r from-[#C5A267]/75 via-[#C5A267]/25 to-transparent origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <p className="mt-2 text-xs text-[#C8C0B5]/90 leading-relaxed line-clamp-1 opacity-0 translate-y-2 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                {photo.detail}
              </p>
            </div>
          </div>

          {/* Respect reduced motion fallback class */}
          {prefersReducedMotion && (
            <span className="sr-only">{photo.detail}</span>
          )}
        </motion.button>
      </div>
    </EditorialReveal>
  );
}

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const pointerInteractive = finePointer && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const smoothGrid = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  // Alternating vertical column drift for museum-grade parallax depth
  const colSlowY = useTransform(smoothGrid, [0, 1], [-18, 18]);
  const colFastY = useTransform(smoothGrid, [0, 1], [22, -22]);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  const handleJump = useCallback(
    (targetIndex: number) => {
      if (activeIndex === null || targetIndex === activeIndex) return;
      setDirection(targetIndex > activeIndex ? 1 : -1);
      setActiveIndex(targetIndex);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  const renderTile = (index: number, drift: number) => {
    const photo = GALLERY_PHOTOS[index];
    if (!photo) return null;

    return (
      <ExhibitionTile
        key={photo.id}
        photo={photo}
        index={index}
        drift={drift}
        pointerInteractive={pointerInteractive}
        onSelect={() => {
          setDirection(1);
          setActiveIndex(index);
        }}
      />
    );
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#0E0D0C] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <KanjiWatermark
        character="静"
        drift={36}
        className="hidden md:block absolute -left-8 top-24 text-[18rem] lg:text-[23rem] text-[#F3EDE4]/[0.025] z-0"
      />

      {/* Subtle Vertical Exhibition Mark on Right Margin */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center gap-3 absolute right-6 top-44 pointer-events-none select-none z-0 opacity-45"
      >
        <span className="h-12 w-px bg-gradient-to-b from-transparent to-[#C5A267]/50" />
        <span
          className="font-jp text-xs tracking-[0.42em] text-[#C5A267]/80"
          style={{ writingMode: 'vertical-rl' }}
          lang="ja"
        >
          写真展
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-[#C5A267]/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <ParallaxTextDrift offset={14}>
            <div>
              <EditorialReveal>
                <div className="flex items-center gap-4 mb-5">
                  <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                  <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                    Experience Gallery · Exhibition I — V
                  </p>
                </div>
              </EditorialReveal>
              <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                <MaskedTextReveal
                  delay={0.08}
                  lines={[
                    <>
                      Shadow, Wood, and <span className="italic">Quietude.</span>
                    </>,
                  ]}
                />
              </h2>
            </div>
          </ParallaxTextDrift>
          <AnimatedFineLine
            delay={0.2}
            className="absolute inset-x-0 bottom-0 h-px bg-[#F3EDE4]/12"
          />

          <EditorialReveal delay={0.1}>
            <p className="text-sm text-[#B4ABA0] max-w-sm leading-[1.72]">
              Five curated scenes from our counter, sake cellar, private tatami room,
              and ceremonial tea closing. Select any plate to inspect closely.
            </p>
          </EditorialReveal>
        </div>

        {/* Asymmetrical Alternating Parallax Columns */}
        <div ref={gridRef} className="mt-14 space-y-6 md:space-y-10">
          {/* Upper Spread */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: colSlowY }}
              className="md:col-span-7 will-change-transform"
            >
              {renderTile(0, 6)}
            </motion.div>

            <motion.div
              style={prefersReducedMotion ? undefined : { y: colFastY }}
              className="md:col-span-5 flex flex-col gap-6 md:gap-8 will-change-transform"
            >
              {renderTile(1, -6)}
              {renderTile(2, 5)}
            </motion.div>
          </div>

          {/* Lower Spread (Inverted Column Speeds) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch pt-2 md:pt-4">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: colFastY }}
              className="md:col-span-7 will-change-transform"
            >
              {renderTile(3, -5)}
            </motion.div>

            <motion.div
              style={prefersReducedMotion ? undefined : { y: colSlowY }}
              className="md:col-span-5 will-change-transform"
            >
              {renderTile(4, 7)}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fullscreen Curated Exhibition Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: CINEMA_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-[#080707]/96 backdrop-blur-md flex flex-col justify-between p-5 md:p-10"
            onClick={handleClose}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#B4ABA0]">
                <span className="font-editorial-serif text-sm text-[#C5A267] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_PHOTOS.length).padStart(2, '0')}
                </span>
                <span className="h-px w-5 bg-[#C5A267]/40" aria-hidden="true" />
                <span className="font-jp text-xs text-[#F3EDE4]/75" lang="ja">
                  {PLATE_MARKS[activeIndex % PLATE_MARKS.length]}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close gallery viewer"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            {/* Main Framed Photograph */}
            <div
              className="relative flex-1 flex items-center justify-center my-5 min-h-0 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="hidden md:inline-flex absolute left-0 z-10 h-12 w-12 items-center justify-center border border-[#F3EDE4]/18 bg-[#0E0D0C]/80 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={activePhoto.id}
                  custom={direction}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * 34,
                          scale: 0.975,
                          clipPath:
                            direction > 0
                              ? 'inset(0% 0% 0% 6%)'
                              : 'inset(0% 6% 0% 0%)',
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * -34,
                          scale: 0.98,
                          clipPath:
                            direction > 0
                              ? 'inset(0% 6% 0% 0%)'
                              : 'inset(0% 0% 0% 6%)',
                        }
                  }
                  transition={{ duration: 0.44, ease: CINEMA_EASE }}
                  className="relative max-h-full max-w-5xl w-full flex items-center justify-center p-2 border border-[#C5A267]/22 bg-[#0E0D0C]/65 will-change-transform"
                >
                  <ResilientImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    loading="eager"
                    fallbackLabel={activePhoto.title}
                    className="max-h-[62vh] w-auto max-w-full object-contain"
                  />
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="hidden md:inline-flex absolute right-0 z-10 h-12 w-12 items-center justify-center border border-[#F3EDE4]/18 bg-[#0E0D0C]/80 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption, Plate Index Rail & Mobile Controls */}
            <div
              className="mx-auto w-full max-w-4xl border-t border-[#F3EDE4]/12 pt-5 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`caption-${activePhoto.id}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: CINEMA_EASE }}
                  >
                    <p className="text-xs tracking-[0.16em] text-[#C5A267]">
                      {activePhoto.subtitle}
                    </p>
                    <h3 className="mt-1 font-editorial-serif text-2xl sm:text-[28px] text-[#F3EDE4] font-normal">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B4ABA0] leading-relaxed max-w-2xl">
                      {activePhoto.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex md:hidden items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4]"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photograph"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4]"
                  >
                    <ChevronRight className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Interactive Exhibition Plate Rail */}
              <div className="flex items-center justify-between gap-4">
                <div
                  className="flex items-center gap-5"
                  role="tablist"
                  aria-label="Select gallery plate"
                >
                  {GALLERY_PHOTOS.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View plate ${idx + 1}: ${item.title}`}
                        onClick={() => handleJump(idx)}
                        className={`relative pb-1.5 font-editorial-serif text-sm tabular-nums transition-colors ${
                          isCurrent
                            ? 'text-[#C5A267]'
                            : 'text-[#B4ABA0]/55 hover:text-[#F3EDE4]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                        {isCurrent && (
                          <motion.span
                            layoutId="lightbox-active-plate"
                            transition={{ duration: 0.3, ease: CINEMA_EASE }}
                            className="absolute inset-x-0 bottom-0 h-px bg-[#C5A267]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <span className="hidden sm:inline text-[11px] tracking-[0.12em] text-[#B4ABA0]/60">
                  Arrow keys to navigate · Esc to close
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
