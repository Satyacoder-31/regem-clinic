import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ListChecks, Microscope, UserCheck, CalendarClock, ShieldAlert } from 'lucide-react';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { HeroBackdrop } from '@/components/HeroBackdrop';
import { CONDITIONS } from '@/lib/content';
import { MEDICAL_DISCLAIMER } from '@/lib/constants';

/**
 * Consistent condition template:
 * overview → how therapy is used/studied → who may be considered →
 * what to expect → process → FAQs → consultation CTA.
 */
export function ConditionPage() {
  const { slug } = useParams<{ slug: string }>();
  const condition = CONDITIONS.find((c) => c.slug === slug);

  if (!condition) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-serif text-display-lg text-charcoal">Condition not found</h1>
        <Link to="/therapies" className="btn-outline mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all therapies
        </Link>
      </div>
    );
  }

  const index = CONDITIONS.findIndex((c) => c.slug === slug);
  const prev = CONDITIONS[(index - 1 + CONDITIONS.length) % CONDITIONS.length];
  const next = CONDITIONS[(index + 1) % CONDITIONS.length];

  return (
    <>
      <Seo
        title={`${condition.title} | ReGenM Clinic Hyderabad`}
        description={`${condition.tagline} — how regenerative therapy is being studied for ${condition.shortTitle.toLowerCase()}, evaluated individually at ReGenM Clinic, Kondapur, Hyderabad.`}
        path={`/conditions/${condition.slug}`}
      />

      <section className="relative overflow-hidden">
        <HeroBackdrop image="/images/hero-cells.jpg" />
        <div className="container-x relative py-14 sm:py-16">
          <Link
            to="/therapies"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 hover:text-gold-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All therapies
          </Link>
          <h1 className="mt-4 font-serif text-display-lg text-cream">{condition.title}</h1>
          <p className="mt-3 max-w-2xl text-cream/80">{condition.tagline}</p>
        </div>
      </section>

      {condition.needsSignOff && (
        <div className="container-x pt-8">
          <p className="flex gap-3 rounded-2xl border border-maroon-200 bg-maroon-50 px-6 py-4 text-xs leading-relaxed text-maroon-700">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            This page is pending final review by Dr. Vijay Bhaskar and describes supportive care
            only — it runs alongside recognised specialist programmes, never instead of them.
          </p>
        </div>
      )}

      <article className="container-x grid gap-10 py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-10">
          <Reveal>
            <section>
              <h2 className="font-serif text-display-md text-charcoal">Overview</h2>
              <p className="mt-4 leading-relaxed text-charcoal-light">{condition.overview}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="flex items-center gap-2 font-serif text-display-md text-charcoal">
                <Microscope className="h-6 w-6 text-gold-500" aria-hidden="true" />
                How therapy is being used or studied
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal-light">{condition.studied}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="flex items-center gap-2 font-serif text-display-md text-charcoal">
                <UserCheck className="h-6 w-6 text-gold-500" aria-hidden="true" />
                Who may be considered
              </h2>
              <ul className="mt-4 space-y-3">
                {condition.whoMayConsider.map((w) => (
                  <li key={w} className="flex gap-2.5 text-sm leading-relaxed text-charcoal-light">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="font-serif text-display-md text-charcoal">What to expect</h2>
              <p className="mt-4 leading-relaxed text-charcoal-light">{condition.whatToExpect}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="flex items-center gap-2 font-serif text-display-md text-charcoal">
                <CalendarClock className="h-6 w-6 text-gold-500" aria-hidden="true" />
                The process
              </h2>
              <ol className="mt-5 space-y-4">
                {condition.process.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon-600 text-sm font-semibold text-cream">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-charcoal-light">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="font-serif text-display-md text-charcoal">Frequently asked questions</h2>
              <div className="mt-6">
                <FaqAccordion items={condition.faqs} />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <p className="rounded-2xl bg-cream-dark/70 px-6 py-4 text-xs leading-relaxed text-charcoal-muted">
              {MEDICAL_DISCLAIMER}
            </p>
          </Reveal>
        </div>

        {/* sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 font-serif text-lg text-charcoal">
                <ListChecks className="h-5 w-5 text-gold-500" aria-hidden="true" />
                At a glance
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-charcoal">Approach</dt>
                  <dd className="text-charcoal-muted">{condition.tagline}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-charcoal">Suitability</dt>
                  <dd className="text-charcoal-muted">Evaluated individually after consultation</dd>
                </div>
                <div>
                  <dt className="font-semibold text-charcoal">Outcome expectations</dt>
                  <dd className="text-charcoal-muted">Documented honestly before any plan</dd>
                </div>
              </dl>
              <Link to="/book" className="btn-primary mt-6 w-full">
                Book a consultation
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 hidden lg:block">
            <nav className="card p-6" aria-label="Other conditions">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
                Other areas
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link to={`/conditions/${prev.slug}`} className="text-charcoal-light hover:text-maroon-600">
                    ← {prev.shortTitle}
                  </Link>
                </li>
                <li>
                  <Link to={`/conditions/${next.slug}`} className="text-charcoal-light hover:text-maroon-600">
                    {next.shortTitle} →
                  </Link>
                </li>
              </ul>
            </nav>
          </Reveal>
        </aside>
      </article>

      <CtaBand />
    </>
  );
}
