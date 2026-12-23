import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  FULL_MENU_ITEMS,
  MENU_CATEGORIES,
  type FullMenuItem,
  type MenuCategory,
} from '../data/restaurant';
import { DishDetailModal } from './DishDetailModal';
import { InteractiveFoodCard } from './InteractiveFoodCard';
import { MagneticButton } from './MagneticButton';

interface FullMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onReserve: () => void;
}

export function FullMenuDrawer({ open, onClose, onReserve }: FullMenuDrawerProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [activeDishIndex, setActiveDishIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? FULL_MENU_ITEMS
      : FULL_MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const activeDish: FullMenuItem | null =
    activeDishIndex !== null ? (filteredItems[activeDishIndex] ?? null) : null;

  const handleCloseModal = useCallback(() => {
    setActiveDishIndex(null);
  }, []);

  const handlePrevDish = useCallback(() => {
    setActiveDishIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNextDish = useCallback(() => {
    setActiveDishIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  // Reset modal selection when switching categories
  const handleSelectCategory = (category: MenuCategory) => {
    setActiveDishIndex(null);
    setSelectedCategory(category);
  };

  useEffect(() => {
    if (!open) {
      setActiveDishIndex(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      // Only close drawer if the detail modal is not currently open
      if (event.key === 'Escape' && activeDishIndex === null) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, activeDishIndex, onClose]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Full Seasonal Menu"
          >
            {/* Dimmed Backdrop */}
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#070606]/84 backdrop-blur-sm"
            />

            {/* Expanded Editorial Monograph Panel */}
            <motion.aside
              key="menu-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-6xl flex-col bg-[#0F0E0D] border-l border-[#C5A267]/20 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-6 px-6 sm:px-10 lg:px-12 pt-7 pb-6 border-b border-[#F3EDE4]/12">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="h-px w-6 bg-[#C5A267]/80" aria-hidden="true" />
                    <p className="text-xs tracking-[0.2em] text-[#C5A267]">
                      KŌI Tasting &amp; À La Carte
                    </p>
                  </div>
                  <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#F3EDE4] leading-none">
                    Seasonal <span className="italic">Menu</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close full menu"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#B4ABA0] hover:text-[#F3EDE4] border border-[#F3EDE4]/18 hover:border-[#C5A267]/60 transition-colors shrink-0"
                >
                  <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>

              {/* Category Filter Tabs */}
              <div className="px-6 sm:px-10 lg:px-12 py-4 border-b border-[#F3EDE4]/10 overflow-x-auto bg-[#0E0D0C]/70">
                <div
                  className="flex items-center gap-7 min-w-max"
                  role="tablist"
                  aria-label="Menu categories"
                >
                  {MENU_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    const count =
                      category === 'All'
                        ? FULL_MENU_ITEMS.length
                        : FULL_MENU_ITEMS.filter((item) => item.category === category).length;

                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectCategory(category)}
                        className={`relative pb-2 text-[13px] tracking-[0.06em] whitespace-nowrap transition-colors flex items-baseline gap-2 ${
                          isActive
                            ? 'text-[#F3EDE4]'
                            : 'text-[#B4ABA0] hover:text-[#F3EDE4]'
                        }`}
                      >
                        <span>{category}</span>
                        <span className="text-[11px] text-[#C5A267]/75 tabular-nums">
                          {count}
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="menu-drawer-tab"
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-x-0 bottom-0 h-px bg-[#C5A267]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Editorial Dish Grid */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-10 lg:px-12 py-8">
                {/* Highlighted 18-Course Omakase Banner */}
                {selectedCategory === 'All' && (
                  <div className="mb-10 bg-[#151312] border border-[#C5A267]/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="max-w-2xl">
                      <p className="text-xs text-[#C5A267] tracking-[0.16em]">
                        Counter Experience · 2 Hours
                      </p>
                      <h3 className="mt-1.5 font-editorial-serif text-2xl sm:text-3xl text-[#F3EDE4] font-normal">
                        Chef’s Grand Omakase (18 Courses)
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.7] text-[#B4ABA0]">
                        Five seasonal otsumami, eleven Edomae nigiri pieces, signature
                        hand roll, house tamago castella, akadashi soup, and seasonal
                        dessert. Optional sake flight (+$110) or Uji tea pairing (+$75).
                      </p>
                    </div>
                    <div className="flex flex-row lg:flex-col items-baseline lg:items-end justify-between gap-3 shrink-0">
                      <span className="font-editorial-serif text-3xl text-[#C5A267] tabular-nums">
                        $265
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onReserve();
                        }}
                        className="text-xs tracking-[0.1em] text-[#F3EDE4] hover:text-[#C5A267] border-b border-[#C5A267]/50 pb-0.5 whitespace-nowrap transition-colors"
                      >
                        Reserve Counter
                      </button>
                    </div>
                  </div>
                )}

                {/* Varied Editorial Photography Grid */}
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredItems.map((item, idx) => {
                      const isFeaturedWide =
                        selectedCategory === 'All' && Boolean(item.featured);
                      return (
                        <InteractiveFoodCard
                          key={item.id}
                          dish={item}
                          index={idx}
                          featured={isFeaturedWide}
                          onSelect={() => setActiveDishIndex(idx)}
                          className={isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''}
                          imageAspectClass={
                            isFeaturedWide
                              ? 'aspect-[16/9]'
                              : 'aspect-[4/3]'
                          }
                        />
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Footer Action */}
              <div className="px-6 sm:px-10 lg:px-12 py-5 border-t border-[#F3EDE4]/12 bg-[#0E0D0C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#B4ABA0]">
                  Select any dish for ingredients &amp; provenance. Prices exclude tax
                  and gratuity.
                </p>
                <MagneticButton strength={0.26} maxOffset={9}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onReserve();
                    }}
                    className="btn-silk btn-silk-burgundy min-h-[46px] px-8 py-2.5 text-[12.5px] tracking-[0.1em] whitespace-nowrap transition-colors"
                  >
                    Reserve a Table
                  </button>
                </MagneticButton>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Detail Modal layered above Full Menu Drawer */}
      <DishDetailModal
        dish={activeDish}
        onClose={handleCloseModal}
        onPrev={filteredItems.length > 1 ? handlePrevDish : undefined}
        onNext={filteredItems.length > 1 ? handleNextDish : undefined}
        onReserve={() => {
          handleCloseModal();
          onClose();
          onReserve();
        }}
        positionLabel={
          activeDishIndex !== null
            ? `${String(activeDishIndex + 1).padStart(2, '0')} / ${String(
                filteredItems.length
              ).padStart(2, '0')}`
            : undefined
        }
      />
    </>
  );
}
