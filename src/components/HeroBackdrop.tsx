import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const RINGS = [280, 440, 620, 820, 1020];

/**
 * Shared hero backdrop — deep maroon luxe:
 * layered radial gold bloom + maroon glow, concentric "cell membrane"
 * ripple rings, film grain, drifting micro-cells, and an optional
 * fade into the page background.
 * Renders as an absolutely-positioned layer; parent must be `relative overflow-hidden`.
 */
export function HeroBackdrop({ className, fadeTo = 'cream', image }: {
  className?: string;
  /** 'cream' fades the bottom edge into the page background; 'none' ends hard (e.g. before a dark band). */
  fadeTo?: 'cream' | 'none';
  image?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {/* layered gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 130% at 88% -12%, rgba(226,174,67,0.50) 0%, rgba(226,174,67,0) 55%),' +
            'radial-gradient(95% 120% at -10% 115%, rgba(150,39,42,0.75) 0%, rgba(150,39,42,0) 62%),' +
            'linear-gradient(155deg, #2C0708 0%, #7A0F12 52%, #610B0E 100%)',
        }}
      />

      {/* ambient imagery, tone-unified with the brand gradient */}
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-luminosity"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(44,7,8,0.85) 0%, rgba(122,15,18,0.55) 55%, rgba(97,11,14,0.35) 100%)',
            }}
          />
        </>
      )}

      {/* concentric cell-membrane ripple rings (top right) */}
      <div className="absolute -right-44 -top-56">
        {RINGS.map((size, i) => (
          <span
            key={size}
            className="absolute rounded-full border border-gold-300"
            style={{
              width: size,
              height: size,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.17 - i * 0.03,
            }}
          />
        ))}
      </div>

      {/* balancing arcs bottom-left */}
      <div className="absolute -bottom-64 -left-48 h-[620px] w-[620px] rounded-full border border-gold-200/10" />
      <div className="absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full border border-gold-200/[0.07]" />

      {/* film grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
        <filter id="rgm-hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#rgm-hero-grain)" />
      </svg>

      {/* drifting micro-cells */}
      {!reduced && (
        <>
          <span className="absolute left-[12%] top-[34%] h-2.5 w-2.5 animate-float rounded-full bg-gold-300/50 blur-[1px]" />
          <span className="absolute right-[30%] top-[16%] h-1.5 w-1.5 animate-float rounded-full bg-gold-200/40 [animation-delay:1.6s]" />
          <span className="absolute bottom-[26%] left-[46%] h-2 w-2 animate-float rounded-full border border-gold-300/40 [animation-delay:3.2s]" />
        </>
      )}

      {/* bottom fade */}
      {fadeTo === 'cream' && (
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-cream" />
      )}
    </div>
  );
}
