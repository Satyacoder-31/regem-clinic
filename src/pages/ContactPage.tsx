import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { CLINIC } from '@/lib/constants';
import { CLINIC_HOURS } from '@/lib/content';

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact & Directions | ReGenM Clinic Kondapur, Hyderabad"
        description={`Visit ReGenM Clinic — ${CLINIC.address.full}. Call ${CLINIC.phones[0].display} or WhatsApp us to book.`}
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="We're easy to reach in Kondapur"
        lead="Call, WhatsApp, or drop in — consultations are available in person and by video."
      />

      <section className="container-x section-pad grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal className="space-y-6">
          <div className="card p-7">
            <h2 className="font-serif text-xl text-charcoal">Call or WhatsApp</h2>
            <div className="mt-4 space-y-3">
              {CLINIC.phones.map((p) => (
                <div key={p.tel} className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${p.tel}`}
                    className="flex items-center gap-2 text-sm font-semibold text-charcoal hover:text-maroon-600"
                  >
                    <Phone className="h-4 w-4 text-maroon-600" aria-hidden="true" />
                    {p.display}
                  </a>
                  <a
                    href={`https://wa.me/${p.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-green-700/10 px-3 py-1 text-xs font-semibold text-green-800 hover:bg-green-700/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-7">
            <h2 className="flex items-center gap-2 font-serif text-xl text-charcoal">
              <Clock className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Clinic hours
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              {CLINIC_HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt className="text-charcoal-light">{h.days}</dt>
                  <dd className="font-semibold text-charcoal">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-7">
            <h2 className="flex items-center gap-2 font-serif text-xl text-charcoal">
              <MapPin className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Address
            </h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-charcoal-light">
              {CLINIC.address.full}
            </address>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-5 !py-2.5 !text-xs"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card h-full overflow-hidden">
            <iframe
              title="ReGenM Clinic location — Kondapur, Hyderabad"
              src={CLINIC.mapsEmbedUrl}
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
