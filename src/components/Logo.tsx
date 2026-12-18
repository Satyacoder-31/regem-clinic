import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * ReGenM wordmark — an inline SVG so no image asset is needed for Phase 1.
 * A final logo file from the clinic (PENDING asset) will replace the mark.
 */
export function Logo({ className, variant = 'dark' }: LogoProps) {
  const wordColor = variant === 'dark' ? 'text-maroon-600' : 'text-cream';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {/* cell mark: dividing cells in the brand gradient */}
      <svg viewBox="0 0 44 44" className="h-9 w-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="rgm-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7A0F12" />
            <stop offset="60%" stopColor="#96272A" />
            <stop offset="100%" stopColor="#C8932A" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="22" r="10" fill="url(#rgm-mark)" opacity="0.92" />
        <circle cx="30" cy="22" r="7.5" fill="none" stroke="#C8932A" strokeWidth="2.4" />
        <circle cx="16" cy="22" r="3.4" fill="#FBF1E4" opacity="0.85" />
      </svg>
      <span className="leading-none">
        <span className={cn('block font-serif text-xl font-bold tracking-tight', wordColor)}>
          Re<span className="text-gold-500">GenM</span>
        </span>
        <span className="block text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-charcoal-muted">
          Clinic
        </span>
      </span>
    </span>
  );
}
