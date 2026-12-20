import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { DAYCARE_CONTENT } from '@/lib/content';

export function DayCarePage() {
  return (
    <>
      <Seo
        title="Day Care Procedures | ReGenM Clinic Kondapur, Hyderabad"
        description="Same-day procedures at ReGenM Clinic — local anaesthesia, single-use sterile consumables, written aftercare and scheduled follow-up."
        path="/day-care"
      />
      <PageHero
        eyebrow="Day Care Procedures"
        title="In and out the same day, with a plan for after"
        lead={DAYCARE_CONTENT.intro}
        image="/images/daycare-room.jpg"
      />

      <section className="container-x section-pad grid gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-serif text-display-md text-charcoal">How day care works here</h2>
          <ul className="mt-6 space-y-4">
            {DAYCARE_CONTENT.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed text-charcoal-light">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-serif text-display-md text-charcoal">Typical procedures</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {DAYCARE_CONTENT.examples.map((e) => (
              <div key={e} className="rounded-2xl border border-charcoal/10 bg-white/70 px-4 py-3 text-sm text-charcoal-light">
                {e}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand heading="Book a day-care assessment" />
    </>
  );
}
