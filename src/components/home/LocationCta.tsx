import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Navigation } from 'lucide-react';
import { CLINIC } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

/** Location map + contact CTA block. */
export function LocationCta() {
  return (
    <section className="container-x section-pad" aria-labelledby="visit-heading">
      <div className="card overflow-hidden lg:grid lg:grid-cols-2">
        <Reveal className="p-8 sm:p-10 lg:p-12">
          <p className="eyebrow">Visit Us</p>
          <h2 id="visit-heading" className="mt-3 font-serif text-display-md text-charcoal">
            In the heart of Kondapur, Hyderabad
          </h2>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-charcoal-light">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600" aria-hidden="true" />
            {CLINIC.address.full}
          </p>
          <div className="mt-5 space-y-2.5">
            {CLINIC.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="flex items-center gap-2 text-sm font-medium text-charcoal-light transition-colors hover:text-maroon-600"
              >
                <Phone className="h-4 w-4 shrink-0 text-maroon-600" aria-hidden="true" />
                {p.display}
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book" className="btn-primary">
              Book Consultation
            </Link>
            <a
              href={CLINIC.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Directions
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-h-[320px]">
          <iframe
            title="ReGenM Clinic location — Kondapur, Hyderabad"
            src={CLINIC.mapsEmbedUrl}
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}
