import type { CSSProperties } from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  driftY: string;
  maxOpacity: number;
  mobileVisible: boolean;
}

// Restrained set of 18 deterministic gold flecks (10 visible on mobile)
const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '8%', top: '18%', size: 2, duration: '19s', delay: '-2s', driftX: '18px', driftY: '-46px', maxOpacity: 0.28, mobileVisible: true },
  { id: 2, left: '16%', top: '64%', size: 1.5, duration: '24s', delay: '-8s', driftX: '-14px', driftY: '-52px', maxOpacity: 0.22, mobileVisible: true },
  { id: 3, left: '24%', top: '38%', size: 2.5, duration: '22s', delay: '-14s', driftX: '12px', driftY: '-38px', maxOpacity: 0.2, mobileVisible: false },
  { id: 4, left: '33%', top: '82%', size: 1.5, duration: '27s', delay: '-5s', driftX: '-20px', driftY: '-56px', maxOpacity: 0.26, mobileVisible: true },
  { id: 5, left: '42%', top: '26%', size: 2, duration: '21s', delay: '-11s', driftX: '22px', driftY: '-42px', maxOpacity: 0.18, mobileVisible: false },
  { id: 6, left: '49%', top: '54%', size: 1.5, duration: '26s', delay: '-1s', driftX: '-16px', driftY: '-48px', maxOpacity: 0.24, mobileVisible: true },
  { id: 7, left: '57%', top: '14%', size: 2.5, duration: '20s', delay: '-16s', driftX: '-12px', driftY: '-36px', maxOpacity: 0.21, mobileVisible: false },
  { id: 8, left: '64%', top: '76%', size: 2, duration: '25s', delay: '-9s', driftX: '16px', driftY: '-54px', maxOpacity: 0.3, mobileVisible: true },
  { id: 9, left: '72%', top: '34%', size: 1.5, duration: '23s', delay: '-4s', driftX: '-18px', driftY: '-44px', maxOpacity: 0.19, mobileVisible: true },
  { id: 10, left: '79%', top: '62%', size: 2, duration: '28s', delay: '-13s', driftX: '14px', driftY: '-50px', maxOpacity: 0.25, mobileVisible: false },
  { id: 11, left: '86%', top: '22%', size: 2.5, duration: '18s', delay: '-7s', driftX: '-15px', driftY: '-40px', maxOpacity: 0.26, mobileVisible: true },
  { id: 12, left: '92%', top: '72%', size: 1.5, duration: '24s', delay: '-18s', driftX: '-22px', driftY: '-46px', maxOpacity: 0.2, mobileVisible: true },
  { id: 13, left: '12%', top: '88%', size: 2, duration: '26s', delay: '-3s', driftX: '20px', driftY: '-58px', maxOpacity: 0.18, mobileVisible: false },
  { id: 14, left: '29%', top: '11%', size: 1.5, duration: '22s', delay: '-15s', driftX: '10px', driftY: '-34px', maxOpacity: 0.23, mobileVisible: true },
  { id: 15, left: '61%', top: '44%', size: 2, duration: '29s', delay: '-6s', driftX: '16px', driftY: '-48px', maxOpacity: 0.17, mobileVisible: false },
  { id: 16, left: '75%', top: '89%', size: 2, duration: '23s', delay: '-10s', driftX: '-14px', driftY: '-52px', maxOpacity: 0.24, mobileVisible: false },
  { id: 17, left: '45%', top: '70%', size: 2.5, duration: '25s', delay: '-17s', driftX: '18px', driftY: '-44px', maxOpacity: 0.16, mobileVisible: true },
  { id: 18, left: '95%', top: '46%', size: 1.5, duration: '20s', delay: '-12s', driftX: '-12px', driftY: '-38px', maxOpacity: 0.22, mobileVisible: false },
];

export function AtmosphericParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[6] overflow-hidden"
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className={`gold-particle absolute rounded-full ${
            p.mobileVisible ? 'block' : 'hidden md:block'
          }`}
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
              '--particle-dx': p.driftX,
              '--particle-dy': p.driftY,
              '--particle-opacity': p.maxOpacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
