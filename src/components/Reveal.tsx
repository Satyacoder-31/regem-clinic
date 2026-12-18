import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  /** Stagger index for siblings revealed together. */
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  /** Render as a different element (e.g. 'li' inside ordered lists). */
  as?: 'div' | 'li' | 'span';
}

/** Shared scroll-reveal wrapper. Becomes a plain fade for reduced-motion users. */
export function Reveal({ children, delay = 0, y = 28, className, once = true, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = as === 'li' ? motion.li : as === 'span' ? motion.span : motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: reduced ? 0.25 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/** Staggered text reveal for headlines — splits words with a clip-style rise. */
export function RevealWords({
  text,
  className,
  wordClassName,
  delay = 0,
  /** 'view' = animate when scrolled into view; 'mount' = animate immediately (above-the-fold heroes). */
  trigger = 'view',
}: {
  text: string;
  className?: string;
  /** Classes applied to each word (e.g. gradient text). */
  wordClassName?: string;
  delay?: number;
  trigger?: 'view' | 'mount';
}) {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  // 'mount' avoids the IntersectionObserver race when the element is already
  // in view on client-side navigation (e.g. clicking the logo → home).
  const triggerProps =
    trigger === 'mount'
      ? { animate: { y: 0, opacity: 1 } }
      : { whileInView: { y: 0, opacity: 1 }, viewport: { once: true } };

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={cn('inline-block will-change-transform', wordClassName)}
            initial={{ y: reduced ? 0 : '110%', opacity: reduced ? 0 : 1 }}
            {...triggerProps}
            transition={{
              duration: reduced ? 0.3 : 0.65,
              delay: reduced ? 0 : delay + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
