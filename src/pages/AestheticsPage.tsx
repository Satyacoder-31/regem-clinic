import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { AESTHETICS_CONTENT } from '@/lib/content';

export function AestheticsPage() {
  return (
    <>
      <Seo
        title="Aesthetics — PRP & PRF Skin and Hair Treatments | ReGenM Clinic Hyderabad"
        description="Doctor-led PRP and PRF treatments for hair and skin at ReGenM Clinic, Kondapur, Hyderabad. Realistic expectations, documented before you begin."
        path="/aesthetics"
      />
      <PageHero
        eyebrow="Aesthetics"
        title="Clinical aesthetics: PRP & PRF for skin and hair"
        lead={AESTHETICS_CONTENT.intro}
        image="/images/prp-treatment.jpg"
      />

      <section className="container-x section-pad">
        <div className="grid gap-6 md:grid-cols-3">
          {AESTHETICS_CONTENT.treatments.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article className="card card-hover h-full p-7">
                <span className="inline-flex h-10 items-center rounded-full bg-brand-gradient-soft px-4 text-xs font-semibold uppercase tracking-[0.15em] text-maroon-600">
                  Growth-factor therapy
                </span>
                <h2 className="mt-5 font-serif text-xl text-charcoal">{t.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{t.blurb}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="rounded-3xl border border-gold-300/40 bg-cream-dark/50 p-7 text-sm leading-relaxed text-charcoal-light">
            <strong className="text-charcoal">An honest note:</strong> growth-factor therapies are
            supportive approaches — outcomes vary between individuals, and no clinic can guarantee
            results. We take baseline photos and review progress at every session, so you can judge
            results on evidence rather than promises.
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-8">
        <Reveal>
          <h2 className="font-serif text-display-md text-charcoal">Common questions</h2>
          <div className="mt-6">
            <FaqAccordion items={AESTHETICS_CONTENT.faqs} />
          </div>
        </Reveal>
      </section>

      <CtaBand heading="Start with a hair or skin assessment" />
    </>
  );
}
