import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface FoodCardDish {
  id: string;
  name: string;
  japaneseName: string;
  category: string;
  origin: string;
  note?: string;
  description: string;
  ingredients?: string[];
  price: string;
  image: string;
  imageAlt: string;
}

interface InteractiveFoodCardProps {
  dish: FoodCardDish;
  onSelect: () => void;
  index?: number;
  featured?: boolean;
  className?: string;
  imageAspectClass?: string;
}

export function InteractiveFoodCard({
  dish,
  onSelect,
  index = 0,
  featured = false,
  className = '',
  imageAspectClass,
}: InteractiveFoodCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Normalized cursor coordinates (-0.5 to 0.5) for subtle 3D tilt & image parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  // Raw pixel coordinates for soft radial spotlight
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.5 };
  const smoothX = useSpring(normX, springConfig);
  const smoothY = useSpring(normY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const imgShiftX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const imgShiftY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}px ${spotY}px, rgba(197, 162, 103, 0.14), rgba(110, 36, 49, 0.06) 42%, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    // Skip 3D mouse tilt for coarse touch pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spotX.set(x);
    spotY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  const resolvedAspect =
    imageAspectClass ?? (featured ? 'aspect-[16/10]' : 'aspect-[4/3]');

  return (
    <motion.div
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.045, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1000 }}
      className={className}
    >
      <motion.article
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor="VIEW"
        aria-label={`View details for ${dish.name}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative flex h-full flex-col bg-[#141210]/70 border border-[#F3EDE4]/10 p-4 sm:p-5 cursor-pointer transition-colors duration-300 hover:border-[#C5A267]/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267] will-change-transform"
      >
        {/* Cursor-Following Soft Spotlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 z-10"
          />
        )}

        {/* Top Gold Hairline Reveal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-px w-0 bg-[#C5A267] z-20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
        />

        {/* Food Photography with Subtle Parallax & Zoom */}
        <div className={`relative w-full overflow-hidden bg-[#0E0D0C] ${resolvedAspect}`}>
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: imgShiftX, y: imgShiftY }
            }
            className="h-[108%] w-[108%] -ml-[4%] -mt-[4%] will-change-transform"
          >
            <ResilientImage
              src={dish.image}
              alt={dish.imageAlt}
              fallbackLabel={dish.name}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/58 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#C5A267]/0 transition-colors duration-500 group-hover:border-[#C5A267]/45"
          />
        </div>

        {/* Typographic Content */}
        <div className="relative z-20 mt-5 flex flex-1 flex-col">
          <div className="flex items-baseline justify-between gap-4">
            <div className="min-w-0">
              <h3
                className={`font-editorial-serif font-normal text-[#F3EDE4] leading-tight transition-colors duration-200 group-hover:text-[#C5A267] ${
                  featured ? 'text-[26px] sm:text-[30px]' : 'text-[23px] sm:text-[25px]'
                }`}
              >
                {dish.name}
              </h3>
              <p
                className="mt-1 font-jp text-[11.5px] tracking-[0.14em] text-[#C5A267]/85"
                lang="ja"
              >
                {dish.japaneseName}
              </p>
            </div>
            <span className="font-editorial-serif text-2xl text-[#F3EDE4] tabular-nums shrink-0">
              {dish.price}
            </span>
          </div>

          <p className="mt-2.5 text-xs text-[#B4ABA0]/90 tracking-[0.03em]">
            <span>{dish.category}</span>
            <span aria-hidden="true" className="mx-2 text-[#C5A267]/60">
              ·
            </span>
            <span>{dish.origin}</span>
            {dish.note && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#C5A267]/60">
                  ·
                </span>
                <span>{dish.note}</span>
              </>
            )}
          </p>

          <p className="mt-3 text-sm leading-[1.7] text-[#B4ABA0] flex-1">
            {dish.description}
          </p>

          {dish.ingredients && dish.ingredients.length > 0 && (
            <p className="mt-4 pt-3.5 border-t border-[#F3EDE4]/8 text-xs text-[#B4ABA0]/75 leading-relaxed">
              {dish.ingredients.slice(0, featured ? 4 : 3).join(' · ')}
            </p>
          )}

          <div className="mt-4 flex items-center justify-between text-[11.5px] tracking-[0.1em] text-[#C5A267]/85">
            <span>View dish details</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
