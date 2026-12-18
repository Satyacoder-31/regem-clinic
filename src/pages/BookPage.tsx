import { PageHero } from '@/components/PageHero';
import { AppointmentForm } from '@/components/AppointmentForm';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { CLINIC } from '@/lib/constants';
import { MapPin, Phone, Clock } from 'lucide-react';
import { CLINIC_HOURS } from '@/lib/content';

export function BookPage() {
  return (
    <>
      <Seo
        title="Book an Appointment | ReGenM Clinic Kondapur, Hyderabad"
        description="Book an in-person or video consultation with Dr. Vijay Bhaskar at ReGenM Clinic, Kondapur, Hyderabad."
        path="/book"
      />
      <PageHero
        eyebrow="Book Appointment"
        title="Book your consultation"
        lead="Choose in-person or video. We'll call to confirm your slot — usually within a few hours during clinic time."
      />

      <section className="container-x grid gap-8 py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal>
          <AppointmentForm />
        </Reveal>

        <Reveal delay={0.1} className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg text-charcoal">
              <Phone className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Prefer to call?
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {CLINIC.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="block font-semibold text-charcoal hover:text-maroon-600">
                  {p.display}
                </a>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg text-charcoal">
              <MapPin className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Where we are
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{CLINIC.address.full}</p>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg text-charcoal">
              <Clock className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Hours
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              {CLINIC_HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-3">
                  <dt className="text-charcoal-muted">{h.days}</dt>
                  <dd className="font-semibold text-charcoal">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </>
  );
}
