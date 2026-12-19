import { useState } from 'react';
import { motion } from 'framer-motion';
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

/** Chip positions around the core (kept inside the container bounds). */
const CHIP_POS: React.CSSProperties[] = [
  { top: '5%', left: '17%' },   // bone
  { top: '3%', right: '17%' },  // lungs
  { top: '33%', left: '0%' },   // skin
  { top: '30%', right: '0%' },  // heart
  { top: '63%', left: '0%' },   // kidney
  { top: '66%', right: '0%' },  // brain
  { bottom: '5%', left: '15%' },// liver
  { bottom: '3%', right: '15%' },// fertility
];

function polar(deg: number, r = 50) {
  const rad = (deg * Math.PI) / 180;
  return {
    left: `${50 + r * Math.cos(rad)}%`,
    top: `${50 + r * Math.sin(rad)}%`,
  };
}

/**
 * Hero visual — "Your Own Healing Kit":
 * a glowing dividing cell core with two counter-rotating orbit rings,
 * surrounded by glass chips of the body's organ systems (the flyer's motif,
 * redesigned). Hovering a chip highlights it.
 */
export function HeroVisual() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px] select-none">
      {/* golden core glow */}
      <div className="absolute inset-8 rounded-full bg-gold-400/20 blur-[100px]" aria-hidden="true" />

      {/* orbit ring 1 (outer, dashed) */}
      <div className={cn('absolute inset-[3%]', !reduced && 'animate-spin-slower')} aria-hidden="true">
        <div className="absolute inset-0 rounded-full border border-dashed border-gold-300/30" />
        {[20, 140, 260].map((deg) => (
          <span key={deg} className="absolute -translate-x-1/2 -translate-y-1/2" style={polar(deg)}>
            <span className={cn('block h-3 w-3 rounded-full bg-gold-300 shadow-gold', !reduced && 'animate-spin-slower-rev')} />
          </span>
        ))}
      </div>

      {/* orbit ring 2 (inner, fine) */}
      <div className={cn('absolute inset-[14%]', !reduced && 'animate-spin-slower-rev')} aria-hidden="true">
        <div className="absolute inset-0 rounded-full border border-gold-200/15" />
        {[80, 200, 320].map((deg) => (
          <span key={deg} className="absolute -translate-x-1/2 -translate-y-1/2" style={polar(deg)}>
            <span className={cn('block h-2 w-2 rounded-full border border-gold-300/70', !reduced && 'animate-spin-slower')} />
          </span>
        ))}
      </div>

      {/* central dividing cells */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-[44%] w-[44%]">
          {/* mother cell */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-gold-300/50 bg-gradient-to-br from-gold-200/25 via-gold-400/10 to-maroon-800/25 backdrop-blur-sm"
            animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-200/25" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-sheen shadow-gold" aria-hidden="true" />
          </motion.div>
          {/* daughter cell (division motif) */}
          <motion.div
            className="absolute -bottom-5 -right-5 h-[52%] w-[52%] rounded-full border-2 border-gold-300/40 bg-gradient-to-br from-gold-300/20 to-maroon-800/30 backdrop-blur-sm"
            animate={reduced ? undefined : { x: [0, 10, 0], y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-200/80" aria-hidden="true" />
          </motion.div>
        </div>
      </div>

      {/* organ-system chips */}
      {ORGAN_SYSTEMS.map((system, i) => {
        const Icon = ICONS[system.id];
        const isActive = active === system.id;

        return (
          <button
            key={system.id}
            type="button"
            className="absolute z-10"
            style={CHIP_POS[i]}
            onMouseEnter={() => setActive(system.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(system.id)}
            onBlur={() => setActive(null)}
            aria-label={system.label}
          >
            <span
              className={cn(
                'flex items-center gap-2.5 rounded-2xl border px-3 py-2 backdrop-blur-md transition-all duration-300',
                isActive
                  ? 'scale-105 border-gold-200 bg-cream/15 shadow-gold'
                  : 'border-gold-300/25 bg-cream/5',
              )}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-sheen text-maroon-900 shadow-gold">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="hidden text-xs font-semibold text-cream sm:block">{system.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
