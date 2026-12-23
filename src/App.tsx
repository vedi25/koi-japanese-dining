/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { AtmosphericParticles } from './components/AtmosphericParticles';
import { BackToTopButton } from './components/BackToTopButton';
import { ChefsSpecialsSection } from './components/ChefsSpecialsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { FullMenuDrawer } from './components/FullMenuDrawer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { ReservationSection } from './components/ReservationSection';
import { SectionTransition } from './components/SectionDivider';

const SECTION_IDS = [
  'home',
  'story',
  'menu',
  'specials',
  'gallery',
  'experience',
  'reservations',
  'contact',
] as const;

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [fullMenuOpen, setFullMenuOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -52% 0px',
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0E0D0C] text-[#F3EDE4] overflow-x-clip">
        {/* Subtle dark cotton-paper surface grain & floating gold motes */}
        <div
          className="editorial-grain pointer-events-none fixed inset-0 z-[5]"
          aria-hidden="true"
        />
        <AtmosphericParticles />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#0E0D0C] focus:border focus:border-[#C5A267] focus:px-4 focus:py-2.5 focus:text-xs focus:tracking-[0.12em] focus:text-[#F3EDE4]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <IntroLoader onComplete={handleIntroComplete} />

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" className="relative z-10">
          {/* 1. Home */}
          <HeroSection
            ready={introComplete}
            onReserveClick={() => handleNavigate('#reservations')}
            onMenuClick={() => handleNavigate('#menu')}
            onStoryClick={() => handleNavigate('#story')}
          />

          <SectionTransition japaneseMark="心" subtitle="Heart" variant="wave" />

          {/* 2. Our Story */}
          <PhilosophySection />

          <SectionTransition japaneseMark="旬" subtitle="Season" variant="sweep" />

          {/* 3. Interactive Menu */}
          <MenuSection
            onOpenFullMenu={() => setFullMenuOpen(true)}
            onReserveClick={() => handleNavigate('#reservations')}
          />

          <SectionTransition japaneseMark="技" subtitle="Craft" variant="wave" />

          {/* 4. Chef's Specials & Omakase */}
          <ChefsSpecialsSection onReserveClick={() => handleNavigate('#reservations')} />

          <SectionTransition japaneseMark="静" subtitle="Quiet" variant="sweep" />

          {/* 5. Gallery */}
          <GallerySection />

          <SectionTransition japaneseMark="間" subtitle="Space" variant="wave" />

          {/* 6. Experience & Horizontal Showcase */}
          <ExperienceSection onReserveClick={() => handleNavigate('#reservations')} />

          <SectionTransition japaneseMark="席" subtitle="Counter" variant="sweep" />

          {/* 7. Reservations */}
          <ReservationSection />

          {/* 8. Contact & Map Preview */}
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
        <BackToTopButton />

        <FullMenuDrawer
          open={fullMenuOpen}
          onClose={() => setFullMenuOpen(false)}
          onReserve={() => handleNavigate('#reservations')}
        />
        <Analytics />
      </div>
    </MotionConfig>
  );
}
