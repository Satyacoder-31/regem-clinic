import { Link } from 'react-router-dom';
import { ArrowUpRight, Dna, ScanFace, Syringe, Stethoscope } from 'lucide-react';
import { PILLARS } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

const ICONS: Record<string, typeof Syringe> = {
  'stem-cell': Stethoscope,
  aesthetics: ScanFace,
  genetics: Dna,
  'day-care': Syringe,
};

/** The "under one roof" pillars — Stem Cell, Aesthetics, Genetics, Day Care. */
export function Pillars() {
  return (
    <section className="container-x section-pad" aria-labelledby="pillars-heading">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Under One Roof</p>
        <h2 id="pillars-heading" className="mt-3 font-serif text-display-lg text-charcoal">
          Complete regenerative care, <span className="text-brand-gradient">four specialities</span>
        </h2>
        <p className="mt-4 text-charcoal-muted">
          One clinic, one doctor-led team, four areas of practice working together on your plan.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, i) => {
          const Icon = ICONS[pillar.id];
          return (
            <Reveal key={pillar.id} delay={i * 0.08}>
              <Link
                to={pillar.href}
                className="card card-hover group relative flex h-full flex-col overflow-hidden p-7"
              >
                {/* photo header */}
                <div className="relative -mx-7 -mt-7 mb-4">
                  <div className="h-36 overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/20 to-white/60" aria-hidden="true" />
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-sheen transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-maroon-900/60 px-3 py-1 font-serif text-lg text-cream backdrop-blur">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="absolute -bottom-5 left-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-cream shadow-gold ring-2 ring-white transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-xl text-charcoal">{pillar.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
                  {pillar.blurb}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
