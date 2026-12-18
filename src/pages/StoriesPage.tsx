import { HeartHandshake } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { MEDICAL_DISCLAIMER } from '@/lib/constants';

/**
 * Patient stories — published only with written patient consent
 * (CMS `testimonials` table carries a consent field; nothing shows
 * until consent_given AND approved are both true).
 * No testimonials exist yet, so this page shows the policy honestly.
 */
export function StoriesPage() {
  return (
    <>
      <Seo
        title="Patient Stories | ReGenM Clinic Hyderabad"
        description="Shared only with written patient consent. Outcomes vary between individuals."
        path="/patient-stories"
      />
      <PageHero
        eyebrow="Patient Stories"
        title="Real stories, told with consent"
        lead="We publish patient experiences only with written, documented consent — and always alongside the note that outcomes vary between individuals."
      />

      <section className="container-x section-pad">
        <Reveal>
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <HeartHandshake className="mx-auto h-10 w-10 text-gold-500" aria-hidden="true" />
            <h2 className="mt-5 font-serif text-display-md text-charcoal">Stories are on the way</h2>
            <p className="mt-4 leading-relaxed text-charcoal-light">
              We are currently collecting written consent from patients willing to share their
              experiences. We would rather show nothing than publish anything unverified.
            </p>
            <p className="mt-6 rounded-2xl bg-cream-dark/70 px-6 py-4 text-xs leading-relaxed text-charcoal-muted">
              Policy: no fake reviews, no incentivised testimonials, no before/after photos without
              documented consent. {MEDICAL_DISCLAIMER}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
