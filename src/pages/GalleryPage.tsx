import { Camera } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { ABOUT } from '@/lib/content';

const AREAS = ['Reception', 'Consultation room', 'Procedure area', 'Processing area', 'Waiting lounge', 'Sterile consumables'];

/**
 * PENDING ASSETS: real facility photos from the clinic.
 * Placeholders make the layout final so photos drop straight in.
 * No before/after photos will be shown without patient consent + disclaimer.
 */
export function GalleryPage() {
  return (
    <>
      <Seo
        title="Gallery & Facility Tour | ReGenM Clinic Hyderabad"
        description="A look inside ReGenM Clinic — consultation, procedure and processing areas at Kondapur, Hyderabad."
        path="/gallery"
      />
      <PageHero
        eyebrow="Gallery"
        title="Inside the ReGenM facility"
        lead={ABOUT.facility}
      />

      <section className="container-x section-pad">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((label, i) => (
            <Reveal key={label} delay={(i % 3) * 0.06}>
              <figure className="card card-hover group overflow-hidden">
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-maroon-600/10 to-gold-500/15">
                  <Camera className="h-8 w-8 text-maroon-600/40" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
                    {label}
                  </p>
                  <p className="mt-1 text-[0.6rem] text-charcoal-muted/70">photo pending</p>
                </div>
                <figcaption className="px-5 py-4 text-sm text-charcoal-muted">{label} at ReGenM Clinic</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className="text-xs leading-relaxed text-charcoal-muted">
            Note: we do not display before/after photographs without documented patient consent and
            the disclaimer that outcomes vary between individuals.
          </p>
        </Reveal>
      </section>

      <CtaBand heading="Prefer to see it in person?" />
    </>
  );
}
