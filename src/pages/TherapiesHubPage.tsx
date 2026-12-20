import { CheckCircle2, CircleDashed, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { TECHNOLOGY_DETAILS, STATUS_LABELS, CONDITIONS, type TherapyStatus } from '@/lib/content';
import { INVESTIGATIONAL_NOTICE } from '@/lib/constants';

const STATUS_ICON: Record<TherapyStatus, typeof CheckCircle2> = {
  established: CheckCircle2,
  'under-research': CircleDashed,
  'doctor-confirm': HelpCircle,
};

const STATUS_CLASS: Record<TherapyStatus, string> = {
  established: 'text-green-700 bg-green-700/10',
  'under-research': 'text-gold-600 bg-gold-500/10',
  'doctor-confirm': 'text-maroon-600 bg-maroon-600/10',
};

export function TherapiesHubPage() {
  return (
    <>
      <Seo
        title="Stem Cell & Regenerative Therapies | ReGenM Clinic Hyderabad"
        description="Stem cell, PRP, PRF, exosomes, MSC, ADSC and SVF explained simply — what each is, how it is sourced, and what is established versus under research."
        path="/therapies"
      />
      <PageHero
        eyebrow="Therapies"
        title="Stem cell & regenerative therapies, explained simply"
        lead="Each technique collects and prepares your body's own healing material differently. Here's what each one is, where it comes from, and — importantly — whether its use is established or under research."
        image="/images/lab-cells.jpg"
      />

      {/* compliance notice */}
      <Reveal className="container-x pt-10">
        <p className="flex gap-3 rounded-2xl border border-gold-300/50 bg-gold-50 px-6 py-4 text-xs leading-relaxed text-charcoal-light">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          {INVESTIGATIONAL_NOTICE}
        </p>
      </Reveal>

      {/* technology grid */}
      <section className="container-x section-pad" aria-labelledby="tech-heading">
        <Reveal>
          <h2 id="tech-heading" className="font-serif text-display-lg text-charcoal">
            The technologies &amp; sources
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TECHNOLOGY_DETAILS.map((tech, i) => {
            const Icon = STATUS_ICON[tech.status];
            return (
              <Reveal key={tech.id} delay={(i % 2) * 0.08}>
                <article id={tech.id} className="card card-hover h-full p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl text-charcoal">{tech.name}</h3>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_CLASS[tech.status]}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {STATUS_LABELS[tech.status]}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal-light">
                    <strong className="text-charcoal">What it is:</strong> {tech.whatItIs}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-light">
                    <strong className="text-charcoal">How it's sourced:</strong> {tech.howSourced}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* conditions */}
      <section className="section-pad bg-cream-dark/60">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <h2 className="font-serif text-display-lg text-charcoal">
              Areas we evaluate
            </h2>
            <p className="mt-4 text-charcoal-muted">
              Each page below explains how therapy is being used or studied for that area, who may
              be considered, and what to expect. Suitability is always evaluated individually after
              consultation.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONDITIONS.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.06}>
                <Link
                  to={`/conditions/${c.slug}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <h3 className="font-serif text-lg text-charcoal">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-muted">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8" />
      <CtaBand />
    </>
  );
}
