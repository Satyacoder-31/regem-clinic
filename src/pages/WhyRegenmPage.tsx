import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { CONSULTATION_STEPS } from '@/lib/constants';
import { WHY_REGENM } from '@/lib/content';

export function WhyRegenmPage() {
  return (
    <>
      <Seo
        title="Why ReGenM — Our Process | Kondapur, Hyderabad"
        description="Consultation, evaluation, personalised plan, procedure, follow-up — and six reasons patients choose ReGenM Clinic."
        path="/why-regenm"
      />
      <PageHero
        eyebrow="Why ReGenM"
        title="A process designed around honest medicine"
        lead="Five steps, no pressure — and a written explanation of what is established versus under research before you decide anything."
      />

      <section className="container-x section-pad">
        <ol className="relative grid gap-6 md:grid-cols-5">
          {CONSULTATION_STEPS.map((step, i) => (
            <Reveal key={step.id} as="li" delay={i * 0.07} className="list-none">
              <div className="card card-hover h-full p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon-600 font-serif text-lg text-cream">
                  {step.id}
                </span>
                <h2 className="mt-4 font-serif text-lg text-charcoal">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{step.blurb}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section-pad bg-cream-dark/60">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <h2 className="font-serif text-display-lg text-charcoal">Why patients choose ReGenM</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_REGENM.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.06}>
                <div className="card card-hover h-full p-6">
                  <h3 className="font-serif text-lg text-charcoal">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{w.blurb}</p>
                </div>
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
