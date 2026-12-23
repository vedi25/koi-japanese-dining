import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  DISH_CATEGORIES,
  FULL_MENU_ITEMS,
  INTERACTIVE_MENU_DISHES,
  type DishCategory,
  type MenuDishItem,
} from '../data/restaurant';
import { DishDetailModal } from './DishDetailModal';
import { InteractiveFoodCard } from './InteractiveFoodCard';
import { MagneticButton } from './MagneticButton';
import {
  AnimatedFineLine,
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxTextDrift,
} from './ParallaxPrimitives';

interface MenuSectionProps {
  onOpenFullMenu: () => void;
  onReserveClick?: () => void;
}

export function MenuSection({ onOpenFullMenu, onReserveClick }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DishCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleDishes =
    activeCategory === 'All'
      ? INTERACTIVE_MENU_DISHES
      : INTERACTIVE_MENU_DISHES.filter((dish) => dish.category === activeCategory);

  const selectedDish: MenuDishItem | null =
    selectedIndex !== null ? (visibleDishes[selectedIndex] ?? null) : null;

  const handleSelectCategory = (category: DishCategory) => {
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  const handleCloseModal = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleDishes.length) % visibleDishes.length
    );
  }, [visibleDishes.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleDishes.length
    );
  }, [visibleDishes.length]);

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#0E0D0C] via-[#151312] to-[#12100F] py-24 md:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle Drifting Japanese Character */}
      <KanjiWatermark
        character="味"
        drift={34}
        className="hidden md:block absolute -left-6 top-16 text-[17rem] lg:text-[22rem] text-[#C5A267]/[0.03] z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10">
          <ParallaxTextDrift offset={12}>
            <div>
              <EditorialReveal>
                <div className="flex items-center gap-4 mb-5">
                  <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                  <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                    Seasonal Menu
                  </p>
                </div>
              </EditorialReveal>
              <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                <MaskedTextReveal
                  delay={0.08}
                  lines={[
                    <>
                      From Ocean to <span className="italic">Counter.</span>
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

          <EditorialReveal delay={0.1} className="flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-sm text-[#B4ABA0] max-w-xs leading-[1.7]">
              Select any dish for ingredients and provenance, or open the full visual
              menu with all {FULL_MENU_ITEMS.length} seasonal offerings.
            </p>
            <MagneticButton strength={0.26} maxOffset={9}>
              <button
                type="button"
                onClick={onOpenFullMenu}
                className="btn-silk btn-silk-outline group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-[12.5px] tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
              >
                <span>View Full Menu</span>
                <ArrowUpRight
                  className="w-4 h-4 stroke-[1.4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </MagneticButton>
          </EditorialReveal>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-8 pb-6 border-b border-[#F3EDE4]/10 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex items-center gap-7 min-w-max"
          >
            {DISH_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? INTERACTIVE_MENU_DISHES.length
                  : INTERACTIVE_MENU_DISHES.filter((d) => d.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category)}
                  className={`relative pb-2.5 text-[13px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 flex items-baseline gap-2 focus-visible:outline-none focus-visible:text-[#F3EDE4] ${
                    isSelected
                      ? 'text-[#F3EDE4]'
                      : 'text-[#B4ABA0] hover:text-[#F3EDE4]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[11px] text-[#C5A267]/75 tabular-nums">
                    {count}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="menu-section-category-underline"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 bottom-0 h-px bg-[#C5A267]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Tilt & Spotlight Food Cards */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleDishes.map((dish, idx) => (
              <InteractiveFoodCard
                key={dish.id}
                dish={dish}
                index={idx}
                onSelect={() => setSelectedIndex(idx)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 pt-8 border-t border-[#F3EDE4]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B4ABA0]/85">
          <p>
            Please inform our team at least 48 hours prior regarding allergies or
            dietary accommodations.
          </p>
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="group inline-flex items-center gap-1.5 text-[#F3EDE4] hover:text-[#C5A267] border-b border-[#C5A267]/40 hover:border-[#C5A267] pb-0.5 whitespace-nowrap self-start sm:self-auto transition-colors"
          >
            <span>Open full visual menu &amp; sake list ({FULL_MENU_ITEMS.length} dishes)</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Dish Detail Modal */}
      <DishDetailModal
        dish={selectedDish}
        onClose={handleCloseModal}
        onPrev={visibleDishes.length > 1 ? handlePrev : undefined}
        onNext={visibleDishes.length > 1 ? handleNext : undefined}
        onReserve={onReserveClick}
        positionLabel={
          selectedIndex !== null
            ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(
                visibleDishes.length
              ).padStart(2, '0')}`
            : undefined
        }
      />
    </section>
  );
}
