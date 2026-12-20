import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { ABOUT } from '@/lib/content';

/**
 * PENDING ASSETS: real facility photos from the clinic will replace the
 * illustrative samples below. No before/after photos will be shown without
 * patient consent + disclaimer.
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
          {[
            { src: '/images/clinic-interior.jpg', label: 'Procedure room', caption: 'Fully equipped procedure room (illustrative image)' },
            { src: '/images/consultation.jpg', label: 'Consultation', caption: 'One-on-one doctor consultations (illustrative image)' },
            { src: '/images/daycare-room.jpg', label: 'Day-care suite', caption: 'Comfortable day-care recovery spaces (illustrative image)' },
            { src: '/images/lab-cells.jpg', label: 'Stem cell lab', caption: 'Stem cell research and review (illustrative image)' },
            { src: '/images/prp-treatment.jpg', label: 'PRP lab work', caption: 'Blood processing for PRP/PRF (illustrative image)' },
            { src: '/images/hero-cells.jpg', label: 'Cellular science', caption: 'The science behind regenerative care (illustrative image)' },
          ].map((img, i) => (
            <Reveal key={img.label} delay={(i % 3) * 0.06}>
              <figure className="card card-hover group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-600">{img.label}</p>
                  <p className="mt-1 text-sm text-charcoal-muted">{img.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className="text-xs leading-relaxed text-charcoal-muted">
            Note: these are illustrative sample photographs — the clinic's own facility photos will
            replace them before launch. We do not display before/after photographs without
            documented patient consent and the disclaimer that outcomes vary between individuals.
          </p>
        </Reveal>
      </section>

      <CtaBand heading="Prefer to see it in person?" />
    </>
  );
}
