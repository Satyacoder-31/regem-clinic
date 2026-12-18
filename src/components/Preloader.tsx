import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Branded preloader: ReGenM mark with a golden cell-division animation.
 * Skipped instantly for reduced-motion users.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => setDone(true), 1700);
    return () => window.clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] grid place-items-center bg-brand-gradient"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6">
            {/* cell-division animation: two cells drifting apart, connected */}
            <div className="relative h-20 w-24">
              <span className="absolute left-0 top-1/2 h-14 w-14 -translate-y-1/2 animate-cell-divide rounded-full bg-gold-sheen opacity-90 shadow-gold [animation-delay:0s]" />
              <span className="absolute right-0 top-1/2 h-14 w-14 -translate-y-1/2 animate-cell-divide rounded-full border-2 border-gold-300 bg-maroon-700/40 opacity-90 [animation-delay:0.35s]" />
              <span className="absolute left-1/2 top-1/2 h-1.5 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/70 blur-[1px]" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              <Logo variant="light" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
