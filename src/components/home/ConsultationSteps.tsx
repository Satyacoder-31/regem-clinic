import { CONSULTATION_STEPS } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

/** "How a consultation works" — 5-step journey teaser. */
export function ConsultationSteps() {
  return (
    <section className="container-x section-pad" aria-labelledby="process-heading">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">The Journey</p>
        <h2 id="process-heading" className="mt-3 font-serif text-display-lg text-charcoal">
          How a consultation <span className="text-brand-gradient">works</span>
        </h2>
      </Reveal>

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {CONSULTATION_STEPS.map((step, i) => (
          <Reveal key={step.id} delay={i * 0.08} as="li" className="h-full list-none">
            <div className="card card-hover flex h-full flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient font-serif text-lg text-cream ring-1 ring-gold-300/50">
                {step.id}
              </span>
              <h3 className="mt-4 font-serif text-lg text-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{step.blurb}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
