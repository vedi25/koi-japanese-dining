import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 680);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={handleClick}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center border border-[#C5A267]/45 bg-[#0E0D0C]/88 text-[#F3EDE4] backdrop-blur-md transition-colors duration-200 hover:bg-[#C5A267] hover:text-[#0E0D0C] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
        >
          <ArrowUp className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
