import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPERIENCE_SLIDES } from '../data/restaurant';
import {
  AnimatedFineLine,
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxTextDrift,
} from './ParallaxPrimitives';
import { ResilientImage } from './ResilientImage';

interface ExperienceSectionProps {
  onReserveClick: () => void;
}

export function ExperienceSection({ onReserveClick }: ExperienceSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollXProgress } = useScroll({
    container: scrollerRef,
  });
  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setActiveSlide(0);
        return;
      }
      const ratio = el.scrollLeft / maxScroll;
      const nextIndex = Math.round(ratio * (EXPERIENCE_SLIDES.length - 1));
      setActiveSlide(Math.max(0, Math.min(EXPERIENCE_SLIDES.length - 1, nextIndex)));
    };

    handleScroll();
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollBySlide = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 480);
    el.scrollBy({
      left: direction * distance,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const jumpToSlide = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (!child) return;
    el.scrollTo({
      left: child.offsetLeft - 24,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="experience"
      className="relative bg-[#12100F] py-24 md:py-32 lg:py-36 overflow-hidden"
    >
      <KanjiWatermark
        character="間"
        drift={34}
        className="hidden md:block absolute -right-8 top-12 text-[19rem] lg:text-[24rem] text-[#C5A267]/[0.028] z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12">
          <ParallaxTextDrift offset={12}>
            <div>
              <EditorialReveal>
                <div className="flex items-center gap-4 mb-5">
                  <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                  <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                    The Dining Experience
                  </p>
                </div>
              </EditorialReveal>
              <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                <MaskedTextReveal
                  delay={0.08}
                  lines={[
                    <>
                      Atmosphere &amp; <span className="italic">Ritual.</span>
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

          <EditorialReveal delay={0.1} className="flex items-end gap-6">
            <p className="text-sm text-[#B4ABA0] max-w-sm leading-[1.72] hidden sm:block">
              From cedar-scented arrival to ceremonial matcha, move through each
              chapter of the evening sequence.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden lg:inline font-editorial-serif text-sm tracking-[0.12em] text-[#C5A267] tabular-nums mr-1">
                {String(activeSlide + 1).padStart(2, '0')} /{' '}
                {String(EXPERIENCE_SLIDES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => scrollBySlide(-1)}
                aria-label="Scroll experience showcase left"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollBySlide(1)}
                aria-label="Scroll experience showcase right"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>
          </EditorialReveal>
        </div>

        {/* Horizontal Storytelling Sequence */}
        <div
          ref={scrollerRef}
          className="mt-12 -mx-6 px-6 md:mx-0 md:px-0 flex gap-6 md:gap-9 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {EXPERIENCE_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeSlide;
            return (
              <motion.article
                key={slide.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 30, clipPath: 'inset(0% 10% 0% 0%)' }
                }
                whileInView={{
                  opacity: 1,
                  x: 0,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group shrink-0 w-[84vw] sm:w-[440px] md:w-[500px] snap-start flex flex-col"
              >
                <div
                  data-cursor="EXPLORE"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0D0C]"
                >
                  <ResilientImage
                    src={slide.image}
                    alt={slide.imageAlt}
                    fallbackLabel={slide.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  {!prefersReducedMotion && idx % 2 === 0 && (
                    <div
                      aria-hidden="true"
                      className="lantern-sheen pointer-events-none absolute inset-0 opacity-60"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3.5 border border-[#C5A267]/0 transition-colors duration-500 group-hover:border-[#C5A267]/45"
                  />
                  <span className="absolute top-4 left-5 font-editorial-serif text-sm text-[#F3EDE4]/90 tabular-nums bg-[#0E0D0C]/60 px-2.5 py-0.5 backdrop-blur-sm border border-[#C5A267]/25">
                    0{idx + 1}
                  </span>
                </div>

                <div
                  className={`mt-5 pt-4 border-t transition-colors duration-500 ${
                    isCurrent ? 'border-[#C5A267]/55' : 'border-[#F3EDE4]/12'
                  }`}
                >
                  <p className="text-xs tracking-[0.14em] text-[#C5A267]">
                    {slide.caption}
                  </p>
                  <h3 className="mt-1.5 font-editorial-serif text-[26px] text-[#F3EDE4] font-normal">
                    {slide.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#B4ABA0]">
                    {slide.note}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Scroll-Linked Horizontal Chapter Progress Rail */}
        <div className="mt-2 flex items-center gap-6">
          <div className="relative h-px flex-1 bg-[#F3EDE4]/12 overflow-hidden">
            <motion.div
              style={
                prefersReducedMotion
                  ? { width: `${((activeSlide + 1) / EXPERIENCE_SLIDES.length) * 100}%` }
                  : { scaleX: smoothProgress }
              }
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#C5A267]/70 via-[#C5A267] to-[#6E2431]"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0" aria-label="Experience chapters">
            {EXPERIENCE_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`View chapter ${idx + 1}: ${slide.title}`}
                className={`font-editorial-serif text-xs tabular-nums px-1.5 py-1 transition-colors ${
                  idx === activeSlide
                    ? 'text-[#C5A267]'
                    : 'text-[#B4ABA0]/55 hover:text-[#F3EDE4]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Private Dining & Ambience Split Strip */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 pt-12 border-t border-[#F3EDE4]/12">
          <EditorialReveal>
            <p className="text-xs tracking-[0.16em] text-[#C5A267]">
              Private Dining
            </p>
            <h3 className="mt-2 font-editorial-serif text-3xl text-[#F3EDE4] font-normal">
              Tatami Alcove for Six
            </h3>
            <p className="mt-3.5 text-sm leading-[1.75] text-[#B4ABA0] max-w-md">
              Secluded behind hand-fitted washi shoji screens, our private dining room
              offers bespoke kaiseki and omakase menus, dedicated sake sommelier
              service, and quiet garden views for intimate gatherings.
            </p>
            <button
              type="button"
              onClick={onReserveClick}
              className="mt-6 text-[12.5px] tracking-[0.1em] text-[#F3EDE4] hover:text-[#C5A267] border-b border-[#C5A267]/50 pb-1 transition-colors"
            >
              Inquire About Private Dining
            </button>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <p className="text-xs tracking-[0.16em] text-[#C5A267]">
              Counter Etiquette
            </p>
            <h3 className="mt-2 font-editorial-serif text-3xl text-[#F3EDE4] font-normal">
              Unhurried Cadence
            </h3>
            <p className="mt-3.5 text-sm leading-[1.75] text-[#B4ABA0] max-w-md">
              We kindly invite guests to arrive ten minutes before seating so warm
              oshibori and welcome tea precede the first course. Subtle fragrance is
              encouraged to honor the delicate aromas of hinoki cypress and dashi.
            </p>
            <p className="mt-6 text-xs text-[#B4ABA0]/80 tracking-[0.04em]">
              Dress code: Smart evening attire · Duration: Approximately two hours
            </p>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
