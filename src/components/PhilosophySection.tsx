import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PHILOSOPHY_PILLARS, RESTAURANT_IMAGES } from '../data/restaurant';
import {
  AnimatedFineLine,
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxImageFrame,
  ParallaxTextDrift,
} from './ParallaxPrimitives';
import { TiltSpotlightFrame } from './TiltSpotlightFrame';

const ATELIER_DETAILS = [
  { value: '10', label: 'Hinoki counter seats' },
  { value: '18', label: 'Seasonal omakase courses' },
  { value: '14 Days', label: 'Cedar-aged winter bluefin' },
  { value: '220 Yr', label: 'Single-plank Kiso cypress' },
] as const;

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  // Delicate counter-drift on the Japanese calligraphy epigraph
  const jpY = useTransform(smoothProgress, [0, 1], [-18, 22]);
  const stripY = useTransform(smoothProgress, [0, 1], [14, -10]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#0E0D0C] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Monumental Whisper-Quiet Background Calligraphy */}
      <KanjiWatermark
        character="心"
        drift={36}
        className="hidden md:block absolute -right-8 top-24 text-[18rem] lg:text-[23rem] text-[#F3EDE4]/[0.025] z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          {/* Left Column: Layered Chef Portrait with Smooth Parallax & Zoom */}
          <EditorialReveal className="lg:col-span-5 flex flex-col" y={30}>
            <div className="relative h-full group">
              <TiltSpotlightFrame cursorLabel="DISCOVER" maxTilt={2.8} className="h-full">
                <ParallaxImageFrame
                  src={RESTAURANT_IMAGES.philosophyCraft}
                  alt="Sushi master slicing marbled bluefin tuna on a pale hinoki cypress cutting board with a mirror-polished yanagiba knife"
                  fallbackLabel="Master Craftsmanship"
                  drift={8}
                  scaleRange={[1.07, 1.01]}
                  revealClip="up"
                  ambientLight
                  className="bg-[#151312] aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[640px]"
                  imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0D0C]/88 via-[#0E0D0C]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                    <p className="text-xs tracking-[0.06em] text-[#F3EDE4]/90">
                      Chef Kenjiro Takahashi · Edomae lineage
                    </p>
                    <span
                      className="font-jp text-xs tracking-[0.2em] text-[#C5A267]/85 shrink-0"
                      lang="ja"
                    >
                      江戸前
                    </span>
                  </div>
                </ParallaxImageFrame>
              </TiltSpotlightFrame>

              {/* Subtle Architectural Offset Frame Behind Image on Desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute -bottom-4 -right-4 w-28 h-28 border-b border-r border-[#C5A267]/30 transition-colors duration-500 group-hover:border-[#C5A267]/65"
              />
            </div>
          </EditorialReveal>

          {/* Right Column: Editorial Storytelling with Counter-Drift Typography */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <EditorialReveal delay={0.06}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                  <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                    Our Philosophy
                  </p>
                </div>
              </EditorialReveal>

              <div className="relative flex flex-wrap items-baseline justify-between gap-6 pb-9">
                <ParallaxTextDrift offset={14} className="max-w-xl">
                  <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                    <MaskedTextReveal
                      delay={0.08}
                      lines={[
                        'Restraint is the',
                        <>
                          highest form of{' '}
                          <span className="italic text-[#F3EDE4]">hospitality.</span>
                        </>,
                      ]}
                    />
                  </h2>
                </ParallaxTextDrift>
                <AnimatedFineLine
                  delay={0.22}
                  className="absolute inset-x-0 bottom-0 h-px bg-[#F3EDE4]/12"
                />

                <motion.div
                  style={prefersReducedMotion ? undefined : { y: jpY }}
                  className="flex flex-col lg:items-end text-left lg:text-right shrink-0 will-change-transform"
                >
                  <span
                    className="font-jp font-light text-2xl md:text-[28px] tracking-[0.25em] text-[#C5A267]"
                    lang="ja"
                  >
                    一期一会
                  </span>
                  <span className="mt-1.5 text-xs tracking-[0.04em] text-[#B4ABA0]">
                    One meeting, unrepeated
                  </span>
                </motion.div>
              </div>

              <EditorialReveal delay={0.18}>
                <div className="mt-9 space-y-5 max-w-[62ch] text-[15.5px] md:text-[16.5px] leading-[1.8] text-[#B4ABA0]">
                  <p>
                    At KŌI, every evening unfolds as a quiet dialogue between season,
                    temperature, and touch. Behind a single plank of unpainted Kiso
                    cypress, no course is hurried and nothing unnecessary enters the room.
                  </p>
                  <p>
                    Drawing upon Tokyo’s classical Edomae traditions while honoring the
                    cold-water harvests of Hokkaido and Kyushu, our kitchen practices
                    patient aging, natural curing, and precise charcoal warmth so each
                    piece reveals its purest essence.
                  </p>
                </div>
              </EditorialReveal>
            </div>

            {/* Editorial Chapters with Clean Hairline Dividers */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-9 pt-9 border-t border-[#F3EDE4]/12">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <EditorialReveal
                  key={pillar.index}
                  delay={0.14 + idx * 0.09}
                  className="group relative flex flex-col pt-3"
                >
                  <span
                    className="absolute top-0 left-0 h-px w-8 bg-[#C5A267]/50 transition-all duration-500 ease-out group-hover:w-full group-hover:bg-[#C5A267]/85"
                    aria-hidden="true"
                  />
                  <span className="font-editorial-serif text-lg text-[#C5A267] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-editorial-serif text-[22px] text-[#F3EDE4] font-normal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#B4ABA0]">
                    {pillar.body}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Atelier Numbers Row with Subtle Floating Depth */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: stripY }}
          className="mt-20 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-b border-[#F3EDE4]/12 py-9 will-change-transform"
        >
          {ATELIER_DETAILS.map((detail, idx) => (
            <EditorialReveal key={detail.label} delay={idx * 0.07} y={14}>
              <div className="flex flex-col">
                <span className="font-editorial-serif text-3xl md:text-[42px] text-[#F3EDE4] tabular-nums font-normal leading-none">
                  {detail.value}
                </span>
                <span className="mt-2.5 text-xs md:text-[13px] tracking-[0.05em] text-[#B4ABA0]">
                  {detail.label}
                </span>
              </div>
            </EditorialReveal>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
