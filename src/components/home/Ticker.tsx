import { Sparkles } from 'lucide-react';
import { TECHNOLOGIES } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const NAMES = TECHNOLOGIES.map((t) => t.name);

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {NAMES.map((name, i) => (
        <span key={`${name}-${i}`} className="flex items-center gap-8 px-8">
          <span className="whitespace-nowrap font-serif text-lg italic text-gold-200">{name}</span>
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-400/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Infinite gold marquee of the clinic's technology names, sitting under the hero. */
export function Ticker() {
  const reduced = useReducedMotion();
  return (
    <div className="relative overflow-hidden border-y border-gold-300/20 bg-maroon-900 py-4" aria-label="Our technologies">
      <div className={`flex w-max ${reduced ? '' : 'animate-marquee'}`}>
        <Row />
        <Row hidden />
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-maroon-900 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-maroon-900 to-transparent" aria-hidden="true" />
    </div>
  );
}
