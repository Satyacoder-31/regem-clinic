import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HeroBackdrop } from '@/components/HeroBackdrop';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  /** Ambient background image (brand-toned). Defaults to the cellular macro. */
  image?: string;
}

/** Shared inner-page hero on the new maroon-luxe backdrop. */
export function PageHero({ eyebrow, title, lead, image = '/images/hero-cells.jpg' }: PageHeroProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <HeroBackdrop image={image} />

      <div className="container-x relative py-14 sm:py-16 lg:py-20">
        <motion.p
          className="eyebrow text-gold-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-3 max-w-3xl font-serif text-display-lg text-cream"
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            className="mt-5 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  );
}
