import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { TECHNOLOGIES } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

/**
 * Technology & sources explainer teaser.
 * Each term links to the Therapies hub (Phase 2) for the full,
 * compliant explanation of what it is, how it's sourced, and what is
 * established versus under research.
 */
export function TherapiesTeaser() {
  return (
    <section className="section-pad relative overflow-hidden bg-maroon-800 text-cream" aria-labelledby="tech-heading">
      {/* ambient cellular texture */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-luminosity"
        style={{ backgroundImage: 'url(/images/hero-cells.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/70 via-maroon-800/60 to-maroon-900/80" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold-300">Technology &amp; Sources</p>
          <h2 id="tech-heading" className="mt-3 font-serif text-display-lg">
            The tools behind regenerative care
          </h2>
          <p className="mt-4 text-cream/70">
            Different techniques collect and prepare your body&apos;s own healing material in
            different ways. Dr. Vijay Bhaskar explains each option in plain language and recommends
            only what suits your evaluation.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {TECHNOLOGIES.map((tech, i) => (
            <Reveal key={tech.id} delay={i * 0.05} as="span">
              <Link
                to={`/therapies#${tech.id}`}
                title={tech.blurb}
                className="group inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-cream/5 px-5 py-2.5 text-sm font-semibold text-gold-200 transition-all duration-300 hover:border-gold-300 hover:bg-cream/10 hover:text-gold-100"
              >
                <FlaskConical className="h-4 w-4 opacity-70" aria-hidden="true" />
                {tech.name}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            to="/therapies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition-colors hover:text-gold-200"
          >
            Explore all therapies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
