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

/* ---------------- DNA helix geometry ---------------- */

const HELIX = (() => {
  const N = 30;
  const H = 300;
  const PAD = 16;
  const CX = 80;
  const R = 42;
  const TURNS = 1.4;
  const pts: Array<{ y: number; x1: number; x2: number; depth: number }> = [];
  for (let i = 0; i <= N; i++) {
    const y = PAD + (i / N) * (H - PAD * 2);
    const ang = (i / N) * Math.PI * 2 * TURNS;
    pts.push({
      y,
      x1: CX + R * Math.cos(ang),
      x2: CX - R * Math.cos(ang),
      depth: Math.sin(ang), // -1 (behind) … 1 (front)
    });
  }
  return pts;
})();

function strandPath(key: 'x1' | 'x2') {
  return (
    'M ' +
    HELIX.map((p) => `${p[key].toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')
  );
}

/** Animated golden DNA double helix: shimmering base pairs + traveling light. */
function Helix() {
  return (
    <svg viewBox="0 0 160 300" className="h-full w-auto" aria-hidden="true">
      <defs>
        <linearGradient id="helix-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3DB9E" />
          <stop offset="50%" stopColor="#E2AE43" />
          <stop offset="100%" stopColor="#C8932A" />
        </linearGradient>
      </defs>

      {/* base-pair rungs — shimmer travels down */}
      {HELIX.map((p, i) =>
        i < HELIX.length - 1 ? (
          <line
            key={`rung-${i}`}
            x1={p.x1}
            y1={p.y}
            x2={p.x2}
            y2={p.y}
            stroke="#E2AE43"
            strokeWidth={1.5}
            opacity={0.12 + 0.42 * ((p.depth + 1) / 2)}
            className="animate-node-glow"
            style={{ animationDelay: `${i * 0.09}s` }}
          />
        ) : null,
      )}

      {/* strands */}
      <path d={strandPath('x1')} fill="none" stroke="url(#helix-gold)" strokeWidth={3.2} strokeLinecap="round" opacity={0.95} />
      <path d={strandPath('x2')} fill="none" stroke="url(#helix-gold)" strokeWidth={3.2} strokeLinecap="round" opacity={0.95} />

      {/* traveling light along the strands */}
      <path d={strandPath('x1')} fill="none" stroke="#FDF3DC" strokeWidth={3.2} strokeLinecap="round" strokeDasharray="3 25" className="animate-stroke-flow" opacity={0.9} />
      <path d={strandPath('x2')} fill="none" stroke="#FDF3DC" strokeWidth={3.2} strokeLinecap="round" strokeDasharray="3 25" className="animate-stroke-flow" style={{ animationDelay: '1.1s' }} opacity={0.9} />

      {/* strand nodes */}
      {HELIX.map((p, i) => {
        const t = (p.depth + 1) / 2;
        const r = 2.4 + 1.6 * t;
        return (
          <g key={`nodes-${i}`}>
            <circle cx={p.x1} cy={p.y} r={r} fill="#F3DB9E" opacity={0.5 + 0.5 * t} className="animate-node-glow" style={{ animationDelay: `${i * 0.09}s` }} />
            <circle cx={p.x2} cy={p.y} r={r} fill="#E2AE43" opacity={0.5 + 0.5 * (1 - t)} className="animate-node-glow" style={{ animationDelay: `${i * 0.09 + 0.45}s` }} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Hero visual — "Your Own Healing Kit":
 * an animated golden DNA helix inside two counter-rotating orbit rings,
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

      {/* central animated DNA helix */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          className="h-[68%]"
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Helix />
        </motion.div>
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
