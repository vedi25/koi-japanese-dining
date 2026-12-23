import { Instagram } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Chef’s Specials', href: '#specials' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#0A0908] border-t border-[#F3EDE4]/10 text-[#B4ABA0]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F3EDE4]/10">
          {/* Brand */}
          <div className="md:col-span-4">
            <span className="font-editorial-serif text-3xl md:text-4xl tracking-[0.32em] text-[#F3EDE4]">
              {RESTAURANT_INFO.name}
            </span>
            <p className="mt-2 text-xs tracking-[0.18em] text-[#C5A267]">
              {RESTAURANT_INFO.subtitle}
            </p>
            <p className="mt-5 text-sm leading-[1.7] max-w-xs">
              A fictional restaurant website concept celebrating seasonal Edomae
              sushi, architectural dining, and refined web craftsmanship.
            </p>
          </div>

          {/* Visit & Contact */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <h3 className="font-serif text-lg text-[#F3EDE4] font-normal mb-2">
                Location <span className="font-sans text-[11px] tracking-[0.08em] text-[#B4ABA0]/70">(Demo)</span>
              </h3>
              <p className="text-sm leading-relaxed">{RESTAURANT_INFO.address}</p>
            </div>
            <div>
              <h3 className="font-serif text-lg text-[#F3EDE4] font-normal mb-2">
                Contact <span className="font-sans text-[11px] tracking-[0.08em] text-[#B4ABA0]/70">(Demo)</span>
              </h3>
              <p className="text-sm tabular-nums">{RESTAURANT_INFO.phoneDisplay}</p>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                title="Demo placeholder email address"
                className="text-sm hover:text-[#F3EDE4] transition-colors"
              >
                {RESTAURANT_INFO.email}
              </a>
            </div>
          </div>

          {/* Hours & Navigation */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-lg text-[#F3EDE4] font-normal mb-3">
                Hours
              </h3>
              <ul className="space-y-2 text-xs leading-relaxed">
                <li>
                  <span className="block text-[#F3EDE4]/85">Tue – Thu</span>
                  <span className="tabular-nums">5:30 PM – 10:30 PM</span>
                </li>
                <li>
                  <span className="block text-[#F3EDE4]/85">Fri – Sat</span>
                  <span className="tabular-nums">5:30 PM – 11:30 PM</span>
                </li>
                <li>
                  <span className="block text-[#F3EDE4]/85">Sunday</span>
                  <span className="tabular-nums">5:00 PM – 10:00 PM</span>
                </li>
                <li>
                  <span className="block text-[#F3EDE4]/85">Monday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#F3EDE4] font-normal mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="hover:text-[#F3EDE4] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Instagram */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} KŌI Japanese Dining — Fictional Portfolio Concept.</p>
            <p className="text-[#B4ABA0]/70">
              All addresses, phone numbers, email, WhatsApp, and social handles shown are demo placeholders.
            </p>
          </div>
          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Demo placeholder Instagram handle"
            className="inline-flex items-center gap-2 text-[#F3EDE4]/85 hover:text-[#C5A267] transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            <span>@koidining (demo)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
