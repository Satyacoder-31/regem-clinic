import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
}

/** Shared inner-page hero: maroon band with golden cell pattern. */
export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-gradient">
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
        <defs>
          <pattern id={`cells-${eyebrow.replace(/\W/g, '')}`} width="140" height="140" patternUnits="userSpaceOnUse">
            <circle cx="34" cy="34" r="28" fill="none" stroke="#EBC56E" strokeWidth="1.4" />
            <circle cx="34" cy="34" r="10" fill="#EBC56E" opacity="0.55" />
            <circle cx="108" cy="96" r="18" fill="none" stroke="#F3DB9E" strokeWidth="1.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#cells-${eyebrow.replace(/\W/g, '')})`} />
      </svg>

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
