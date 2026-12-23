import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

// Primary desktop navigation stays concise (5 links — strict 3-zone contract)
const DESKTOP_NAV_LINKS = [
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'specials', label: 'Specials', href: '#specials' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'experience', label: 'Experience', href: '#experience' },
] as const;

// Mobile drawer exposes all 8 full sections
const MOBILE_NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'specials', label: 'Chef’s Specials', href: '#specials' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'reservations', label: 'Reservations', href: '#reservations' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0E0D0C]/92 backdrop-blur-md border-b border-[#F3EDE4]/10'
            : 'bg-gradient-to-b from-[#0E0D0C]/80 via-[#0E0D0C]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12 lg:px-16 transition-[height] duration-300 ${
            scrolled ? 'h-16 md:h-[72px]' : 'h-16 md:h-24'
          }`}
        >
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="font-editorial-serif text-2xl md:text-[28px] font-normal tracking-[0.32em] text-[#F3EDE4] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E0D0C]"
          >
            KŌI
          </a>

          {/* Zone 2: Clean Single-Line Text Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-11"
          >
            {DESKTOP_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`group relative py-1.5 text-[13px] tracking-[0.07em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#F3EDE4] ${
                    isActive
                      ? 'text-[#F3EDE4]'
                      : 'text-[#B4ABA0] hover:text-[#F3EDE4]'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C5A267]"
                    />
                  ) : (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#F3EDE4]/40 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action with Silk Sweep */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton className="hidden md:inline-flex" strength={0.26} maxOffset={8}>
              <button
                type="button"
                onClick={() => handleLinkClick('#reservations')}
                className="btn-silk btn-silk-outline inline-flex items-center justify-center px-6 py-2.5 text-[12.5px] tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
              >
                Reserve a Table
              </button>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center w-11 h-11 text-[#F3EDE4] hover:text-[#C5A267] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline Gold Scroll Progress Track */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className={`absolute bottom-0 left-0 right-0 h-px bg-[#C5A267]/65 origin-left transition-opacity duration-300 ${
              scrolled ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 bg-[#0E0D0C]/98 backdrop-blur-lg md:hidden flex flex-col justify-between px-8 pt-24 pb-10 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {MOBILE_NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.04 * index,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`font-editorial-serif text-3xl tracking-wide transition-colors py-1 min-h-[44px] flex items-baseline gap-4 ${
                    activeSection === link.id ? 'text-[#C5A267] italic' : 'text-[#F3EDE4]'
                  }`}
                >
                  <span className="font-sans text-[11px] text-[#C5A267]/70 tabular-nums">
                    0{index + 1}
                  </span>
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 pt-5 border-t border-[#F3EDE4]/12 space-y-4"
            >
              <p className="text-xs text-[#B4ABA0] tracking-[0.06em]">
                Tue – Sun · 5:30 PM – 11:00 PM · West Village
              </p>
              <button
                type="button"
                onClick={() => handleLinkClick('#reservations')}
                className="btn-silk btn-silk-burgundy w-full min-h-[48px] text-[13px] tracking-[0.1em] px-6 py-3 transition-colors"
              >
                Reserve a Table
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
