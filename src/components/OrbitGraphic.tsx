import { useState } from 'react';
import {
  Bone,
  Brain,
  Droplets,
  Heart,
  ShieldCheck,
  Sparkles,
  Waves,
  Wind,
} from 'lucide-react';
import { ORGAN_SYSTEMS } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const ICONS: Record<string, typeof Bone> = {
  bone: Bone,
  lungs: Wind,
  skin: Sparkles,
  heart: Heart,
  kidney: Droplets,
  brain: Brain,
  liver: Waves,
  fertility: ShieldCheck,
};

const RADIUS = 38; // % of container

interface OrbitGraphicProps {
  className?: string;
}

/**
 * The flyer's circular organ-system motif, redesigned as an interactive orbit:
 * a slowly rotating golden ring of organ nodes around a human silhouette.
 * Hovering/focusing a node pauses the ring and highlights that system.
 * Rotation is disabled for reduced-motion users.
 */
export function OrbitGraphic({ className }: OrbitGraphicProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const activeSystem = ORGAN_SYSTEMS.find((s) => s.id === active);

  return (
    <div
      className={cn('group relative mx-auto aspect-square w-full max-w-[560px]', className)}
    >
      {/* soft golden halo */}
      <div className="absolute inset-8 rounded-full bg-gold-sheen opacity-25 blur-3xl" aria-hidden="true" />

      {/* breathing glow behind the silhouette */}
      <div
        className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/25 blur-2xl motion-safe:animate-pulse"
        aria-hidden="true"
      />

      {/* inner dashed orbit — counter-direction depth ring */}
      <div className="absolute inset-[16%] rounded-full border border-dashed border-gold-300/30" aria-hidden="true" />

      {/* rotating ring: track + nodes; inner content counter-rotates to stay upright */}
      <div
        className={cn(
          'absolute inset-0',
          !reduced && 'animate-spin-slower group-hover:[animation-play-state:paused]',
        )}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7A0F12" />
              <stop offset="100%" stopColor="#C8932A" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="url(#orbit-stroke)"
            strokeWidth="0.35"
            strokeDasharray="1.2 1.8"
            strokeLinecap="round"
          />
        </svg>

        {ORGAN_SYSTEMS.map((system, i) => {
          const angle = ((360 / ORGAN_SYSTEMS.length) * i - 90) * (Math.PI / 180);
          const x = 50 + RADIUS * Math.cos(angle);
          const y = 50 + RADIUS * Math.sin(angle);
          const Icon = ICONS[system.id];
          const isActive = active === system.id;

          return (
            <button
              key={system.id}
              type="button"
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
              onMouseEnter={() => setActive(system.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(system.id)}
              onBlur={() => setActive(null)}
              aria-label={system.label}
            >
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 lg:h-14 lg:w-14',
                  isActive
                    ? 'scale-110 border-gold-500 bg-gold-sheen text-maroon-900 shadow-gold'
                    : 'border-gold-300/70 bg-cream-light/90 text-maroon-600 shadow-soft backdrop-blur',
                  !reduced && 'animate-spin-slower-rev',
                )}
              >
                <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* human silhouette (stylised) */}
      <svg
        viewBox="0 0 200 340"
        className="absolute inset-0 m-auto h-[40%] w-auto text-charcoal/15"
        role="img"
        aria-label="Human silhouette surrounded by the body's organ systems"
      >
        <g fill="currentColor">
          <circle cx="100" cy="40" r="22" />
          <path d="M70 88 C70 76 84 68 100 68 C116 68 130 76 130 88 L134 198 L66 198 Z" />
          <path d="M74 92 C 64 110 60 140 58 170 L 70 172 C 72 144 76 118 84 98 Z" />
          <path d="M126 92 C 136 110 140 140 142 170 L 130 172 C 128 144 124 118 116 98 Z" />
          <path d="M74 198 L88 198 L94 322 L70 322 Z" />
          <path d="M112 198 L126 198 L130 322 L106 322 Z" />
        </g>
      </svg>

      {/* active system label */}
      <div
        className={cn(
          'absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-maroon-600 px-4 py-1.5 text-xs font-semibold text-cream shadow-soft transition-all duration-300',
          activeSystem ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        )}
        aria-live="polite"
      >
        {activeSystem?.label ?? ''}
      </div>
    </div>
  );
}
