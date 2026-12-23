import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { FoodCardDish } from './InteractiveFoodCard';
import { ResilientImage } from './ResilientImage';

interface DishDetailModalProps {
  dish: FoodCardDish | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onReserve?: () => void;
  positionLabel?: string;
}

export function DishDetailModal({
  dish,
  onClose,
  onPrev,
  onNext,
  onReserve,
  positionLabel,
}: DishDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!dish) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        event.stopPropagation();
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        event.stopPropagation();
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [dish, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            key="dish-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070606]/88 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            key={dish.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[92svh] overflow-y-auto bg-[#12100F] border border-[#C5A267]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#12100F]/95 backdrop-blur-md border-b border-[#F3EDE4]/10">
              <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-[#B4ABA0]">
                <span className="text-[#C5A267]">{dish.category}</span>
                {positionLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{positionLabel}</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous dish"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F3EDE4]/15 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next dish"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F3EDE4]/15 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dish details"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F3EDE4]/20 text-[#F3EDE4] hover:border-[#C5A267] hover:text-[#C5A267] transition-colors"
                >
                  <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Content Split */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              {/* Large Photograph */}
              <div className="md:col-span-7 relative bg-[#0E0D0C] aspect-[4/3] md:aspect-auto md:min-h-[460px] overflow-hidden">
                <ResilientImage
                  src={dish.image}
                  alt={dish.imageAlt}
                  fallbackLabel={dish.name}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#12100F]/65 to-transparent"
                />
              </div>

              {/* Editorial Detail Panel */}
              <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p
                    className="font-jp text-xs tracking-[0.2em] text-[#C5A267]"
                    lang="ja"
                  >
                    {dish.japaneseName}
                  </p>

                  <h2
                    id="dish-modal-title"
                    className="mt-2 font-editorial-serif text-3xl sm:text-4xl font-normal text-[#F3EDE4] leading-[1.08]"
                  >
                    {dish.name}
                  </h2>

                  <div className="mt-4 flex items-baseline justify-between gap-4 pb-5 border-b border-[#F3EDE4]/12">
                    <span className="text-xs tracking-[0.06em] text-[#B4ABA0]">
                      Origin · <span className="text-[#F3EDE4]">{dish.origin}</span>
                    </span>
                    <span className="font-editorial-serif text-3xl text-[#C5A267] tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </div>

                  <p className="mt-6 text-[15px] leading-[1.78] text-[#B4ABA0]">
                    {dish.description}
                  </p>

                  {dish.ingredients && dish.ingredients.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-[#F3EDE4]/10">
                      <h3 className="text-xs tracking-[0.18em] text-[#C5A267] mb-3.5">
                        Key Ingredients
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#F3EDE4]/90">
                        {dish.ingredients.map((ingredient) => (
                          <li key={ingredient} className="flex items-baseline gap-2.5">
                            <span
                              className="text-[#C5A267]/80 text-xs shrink-0"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-[#F3EDE4]/12 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] text-xs tracking-[0.1em] text-[#B4ABA0] hover:text-[#F3EDE4] transition-colors"
                  >
                    Return to Menu
                  </button>
                  {onReserve && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onReserve();
                      }}
                      className="btn-silk btn-silk-burgundy min-h-[46px] px-7 py-2.5 text-[12.5px] tracking-[0.1em] whitespace-nowrap transition-colors"
                    >
                      Reserve for Tasting
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
