import { ExternalLink, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import {
  AnimatedFineLine,
  EditorialReveal,
  MaskedTextReveal,
  ParallaxTextDrift,
} from './ParallaxPrimitives';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#0C0B0A] py-24 md:py-32"
    >
      <AnimatedFineLine className="absolute inset-x-0 top-0 h-px bg-[#F3EDE4]/10" origin="center" />
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <ParallaxTextDrift offset={10}>
                <EditorialReveal>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                    <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                      Visit &amp; Contact
                    </p>
                  </div>
                </EditorialReveal>
                <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.015em]">
                  <MaskedTextReveal
                    delay={0.08}
                    lines={[
                      <>
                        Find Us on <span className="italic">Lantern Row.</span>
                      </>,
                    ]}
                  />
                </h2>
              </ParallaxTextDrift>

              <EditorialReveal delay={0.1} className="mt-10 space-y-6">
                <div className="flex items-start gap-4 pb-5 border-b border-[#F3EDE4]/10">
                  <MapPin className="w-4 h-4 text-[#C5A267] mt-1 shrink-0 stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#B4ABA0]">Address (Demo Placeholder)</p>
                    <p className="mt-1 text-sm text-[#F3EDE4] leading-relaxed">
                      {RESTAURANT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-5 border-b border-[#F3EDE4]/10">
                  <Phone className="w-4 h-4 text-[#C5A267] mt-1 shrink-0 stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#B4ABA0]">Telephone (Demo Placeholder)</p>
                    <p className="mt-1 text-sm text-[#F3EDE4] tabular-nums">
                      {RESTAURANT_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-5 border-b border-[#F3EDE4]/10">
                  <Mail className="w-4 h-4 text-[#C5A267] mt-1 shrink-0 stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#B4ABA0]">Email (Demo Placeholder)</p>
                    <a
                      href={`mailto:${RESTAURANT_INFO.email}`}
                      title="Demo placeholder email address"
                      className="mt-1 block text-sm text-[#F3EDE4] hover:text-[#C5A267] transition-colors"
                    >
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="w-4 h-4 text-[#C5A267] mt-1 shrink-0 stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#B4ABA0]">Instagram (Demo Placeholder)</p>
                    <a
                      href={RESTAURANT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Demo placeholder Instagram handle"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#F3EDE4] hover:text-[#C5A267] transition-colors"
                    >
                      <span>{RESTAURANT_INFO.instagramHandle} (demo)</span>
                      <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>

          {/* Right: Refined Architectural Google Maps Embed Placeholder */}
          <EditorialReveal delay={0.12} className="lg:col-span-7 flex flex-col">
            <div className="relative h-full min-h-[380px] lg:min-h-[460px] w-full overflow-hidden border border-[#F3EDE4]/12 bg-[#141210] flex flex-col justify-between p-7 sm:p-10">
              {/* Subtle Architectural Street Grid Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(243,237,228,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,237,228,0.12) 1px, transparent 1px)',
                  backgroundSize: '56px 56px',
                }}
              />
              {/* Diagonal Avenue Suggestion */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-24 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(128deg, transparent 49.2%, rgba(197,162,103,0.45) 49.6%, rgba(197,162,103,0.45) 50.4%, transparent 50.8%)',
                }}
              />

              {/* Top Corner Map Label */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-xs tracking-[0.16em] text-[#C5A267]">
                  Fictional Location · Map Preview Placeholder
                </span>
                <span className="text-xs text-[#B4ABA0] tabular-nums">
                  {RESTAURANT_INFO.coordinates}
                </span>
              </div>

              {/* Center Venue Pin */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center py-8">
                <div className="relative flex h-14 w-14 items-center justify-center border border-[#C5A267]/65 bg-[#0E0D0C]/90">
                  <MapPin className="w-5 h-5 text-[#C5A267] stroke-[1.5]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-editorial-serif text-2xl text-[#F3EDE4] tracking-[0.2em]">
                  KŌI
                </p>
                <p className="mt-1 text-xs text-[#B4ABA0] max-w-xs">
                  {RESTAURANT_INFO.address}
                </p>
              </div>

              {/* Bottom Action & Opening Summary */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F3EDE4]/12 pt-5">
                <div className="text-xs text-[#B4ABA0] space-y-1">
                  <p className="text-[#F3EDE4]/90">Evening Service</p>
                  <p className="tabular-nums">Tue – Sun · 5:30 PM – 11:00 PM</p>
                </div>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-silk btn-silk-outline inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-xs tracking-[0.1em] transition-colors self-start sm:self-auto"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
