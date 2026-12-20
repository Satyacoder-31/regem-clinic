import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { CLINIC, MEDICAL_DISCLAIMER } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

/** Closing consultation CTA band for inner pages, with the disclaimer. */
export function CtaBand({ heading }: { heading?: string }) {
  return (
    <Reveal className="container-x pb-16">
      <div className="relative overflow-hidden rounded-4xl bg-brand-gradient px-8 py-10 text-center sm:px-12">
        <div
          className="absolute inset-0 opacity-30 mix-blend-luminosity"
          style={{ backgroundImage: 'url(/images/hero-cells.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/60 to-maroon-800/30" aria-hidden="true" />
        <div className="relative">
        <h2 className="font-serif text-display-md text-cream">
          {heading ?? 'Not sure where to start?'}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream/75">
          Start with a consultation. Suitability is {`evaluated individually`}, and every option is
          explained before you decide.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link to="/book" className="btn-gold">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Consultation
          </Link>
          <a
            href={CLINIC.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !border-cream/30 !bg-cream/10 !text-cream hover:!border-gold-300 hover:!text-gold-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
        <p className="mx-auto mt-7 max-w-2xl text-xs leading-relaxed text-cream/55">
          {MEDICAL_DISCLAIMER}
        </p>
        </div>
      </div>
    </Reveal>
  );
}
