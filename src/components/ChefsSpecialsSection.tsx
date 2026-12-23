import { ArrowUpRight } from 'lucide-react';
import { CHEFS_SPECIALS, OMAKASE_COURSES_SUMMARY } from '../data/restaurant';
import {
  AnimatedFineLine,
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxImageFrame,
  ParallaxTextDrift,
} from './ParallaxPrimitives';
import { MagneticButton } from './MagneticButton';
import { TiltSpotlightFrame } from './TiltSpotlightFrame';

interface ChefsSpecialsSectionProps {
  onReserveClick: () => void;
}

export function ChefsSpecialsSection({ onReserveClick }: ChefsSpecialsSectionProps) {
  return (
    <section
      id="specials"
      className="relative bg-[#0E0D0C] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <KanjiWatermark
        character="匠"
        drift={38}
        className="hidden md:block absolute -right-10 top-12 text-[19rem] lg:text-[24rem] text-[#F3EDE4]/[0.024] z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <ParallaxTextDrift offset={12}>
            <div>
              <EditorialReveal>
                <div className="flex items-center gap-4 mb-5">
                  <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                  <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                    Chef’s Specials
                  </p>
                </div>
              </EditorialReveal>
              <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                <MaskedTextReveal
                  delay={0.08}
                  lines={[
                    <>
                      Provenance &amp; <span className="italic">Patience.</span>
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
              Two hallmark expressions from our kitchen this season, alongside the
              eighteen-course counter progression crafted nightly by Chef Takahashi.
            </p>
          </EditorialReveal>
        </div>

        {/* Alternating Editorial Feature Spreads */}
        <div className="mt-16 space-y-24 md:space-y-32">
          {CHEFS_SPECIALS.map((special, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={special.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Cinematic Food Photography */}
                <EditorialReveal
                  y={28}
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}
                >
                  <TiltSpotlightFrame cursorLabel="VIEW" maxTilt={3.2}>
                    <ParallaxImageFrame
                      src={special.image}
                      alt={special.imageAlt}
                      fallbackLabel={special.name}
                      drift={isReversed ? -7 : 7}
                      scaleRange={[1.08, 1.0]}
                      revealClip={isReversed ? 'right' : 'left'}
                      ambientLight
                      className="aspect-[16/11] w-full bg-[#151312]"
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    >
                      <div
                        className="pointer-events-none absolute inset-4 border border-[#C5A267]/0 transition-colors duration-500 group-hover:border-[#C5A267]/40"
                        aria-hidden="true"
                      />
                    </ParallaxImageFrame>
                  </TiltSpotlightFrame>
                </EditorialReveal>

                {/* Provenance Copy & Ingredients */}
                <EditorialReveal
                  delay={0.1}
                  y={22}
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}
                >
                  <p className="text-xs tracking-[0.18em] text-[#C5A267]">
                    {special.tag}
                  </p>
                  <h3 className="mt-3 font-editorial-serif text-3xl sm:text-4xl text-[#F3EDE4] font-normal leading-[1.1]">
                    {special.name}
                  </h3>
                  <p
                    className="mt-2 font-jp text-xs text-[#C5A267]/80 tracking-[0.18em]"
                    lang="ja"
                  >
                    {special.japaneseName}
                  </p>

                  <p className="mt-6 text-[15px] leading-[1.78] text-[#B4ABA0]">
                    {special.description}
                  </p>

                  <ul className="mt-7 pt-6 border-t border-[#F3EDE4]/12 space-y-2.5 text-sm text-[#F3EDE4]/90">
                    {special.highlights.map((item) => (
                      <li key={item} className="flex items-baseline gap-3">
                        <span className="text-[#C5A267] text-xs" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center justify-between gap-6 pt-5 border-t border-[#F3EDE4]/10">
                    <span className="font-editorial-serif text-3xl text-[#F3EDE4] tabular-nums">
                      {special.price}
                    </span>
                    <button
                      type="button"
                      onClick={onReserveClick}
                      className="group inline-flex items-center gap-2 text-[12.5px] tracking-[0.1em] text-[#F3EDE4] hover:text-[#C5A267] border-b border-[#C5A267]/45 hover:border-[#C5A267] pb-1 transition-colors"
                    >
                      <span>Reserve Tasting</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </EditorialReveal>
              </div>
            );
          })}
        </div>

        {/* Dedicated 18-Course Omakase Centerpiece */}
        <EditorialReveal
          delay={0.08}
          className="relative overflow-hidden mt-28 bg-[#151312] border border-[#C5A267]/25 p-8 sm:p-12 md:p-16"
        >
          <span
            aria-hidden="true"
            lang="ja"
            className="pointer-events-none select-none hidden md:block absolute -bottom-10 -right-4 font-jp font-light text-[13rem] leading-none text-[#C5A267]/[0.045]"
          >
            匠
          </span>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.2em] text-[#C5A267]">
                The Counter Experience
              </p>
              <h3 className="mt-3 font-editorial-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-[#F3EDE4] font-normal">
                Eighteen-Course <span className="italic">Omakase.</span>
              </h3>
              <p className="mt-5 text-sm md:text-[15px] leading-[1.75] text-[#B4ABA0]">
                Seated directly before the cypress board for two unhurried hours.
                Available nightly at 5:45 PM and 8:30 PM with optional Junmai Daiginjo
                sake or single-estate Uji tea pairings.
              </p>
              <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-sm">
                <span className="font-editorial-serif text-3xl text-[#C5A267] tabular-nums">
                  $265 per guest
                </span>
                <span className="text-[#B4ABA0] text-xs">
                  Sake pairing +$110 · Tea pairing +$75
                </span>
              </div>
              <MagneticButton className="mt-8">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="btn-silk btn-silk-burgundy inline-flex items-center justify-center min-h-[48px] px-8 py-3 text-[12.5px] tracking-[0.1em] transition-colors"
                >
                  Reserve Counter Seating
                </button>
              </MagneticButton>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-2 lg:pt-4 border-t lg:border-t-0 lg:border-l border-[#F3EDE4]/12 lg:pl-12">
              {OMAKASE_COURSES_SUMMARY.map((phase) => (
                <div key={phase.step} className="pb-5 border-b border-[#F3EDE4]/10">
                  <span className="font-editorial-serif text-lg text-[#C5A267]">
                    {phase.step}
                  </span>
                  <h4 className="mt-1.5 font-editorial-serif text-2xl text-[#F3EDE4] font-normal">
                    {phase.title}
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#B4ABA0]">
                    {phase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
