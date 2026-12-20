import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, AlertCircle } from 'lucide-react';
import { Logo } from './Logo';
import {
  CLINIC,
  MEDICAL_DISCLAIMER,
  INVESTIGATIONAL_NOTICE,
} from '@/lib/constants';

const QUICK_LINKS = [
  { label: 'About ReGenM', href: '/about' },
  { label: 'Dr. Vijay Bhaskar', href: '/dr-vijay-bhaskar' },
  { label: 'Why ReGenM / Process', href: '/why-regenm' },
  { label: 'Patient Stories', href: '/patient-stories' },
  { label: 'Blog / Health Education', href: '/blog' },
  { label: 'Book Appointment', href: '/book' },
];

const THERAPY_LINKS = [
  { label: 'Stem Cell & Regenerative Therapies', href: '/therapies' },
  { label: 'Aesthetics (PRP / PRF)', href: '/aesthetics' },
  { label: 'Genetics — Testing & Counselling', href: '/genetics' },
  { label: 'Day Care Procedures', href: '/day-care' },
  { label: 'Gallery & Facility Tour', href: '/gallery' },
  { label: 'FAQs', href: '/faqs' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Medical Disclaimer', href: '/medical-disclaimer' },
];

export function Footer() {
  return (
    <footer className="bg-maroon-800 text-cream/85">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-cream/70">{CLINIC.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-cream/70">{CLINIC.positioning}</p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-serif text-lg text-gold-300">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="transition-colors hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Treatments">
          <h3 className="font-serif text-lg text-gold-300">Treatments</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {THERAPY_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="transition-colors hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-serif text-lg text-gold-300">Visit Us</h3>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              {CLINIC.address.full}
            </p>
            {CLINIC.phones.map((p) => (
              <p key={p.tel} className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <a href={`tel:${p.tel}`} className="transition-colors hover:text-gold-300">
                  {p.display}
                </a>
              </p>
            ))}
          </address>
        </div>
      </div>

      {/* Medical disclaimer — mandatory, visible in footer */}
      <div className="border-t border-cream/10">
        <div className="container-x space-y-3 py-6 text-xs leading-relaxed text-cream/65">
          <p className="flex gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
            <span>
              <strong className="text-cream/85">Medical Disclaimer:</strong> {MEDICAL_DISCLAIMER}
            </span>
          </p>
          <p className="flex gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
            <span>{INVESTIGATIONAL_NOTICE}</span>
          </p>
          {/* PENDING: replace with verified registration / council numbers */}
          <p>
            Clinic Registration: {CLINIC.registration.clinicRegistration} · Medical Council No.:{' '}
            {CLINIC.registration.councilNumber}
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} ReGenM Clinic. All rights reserved.</p>
          <nav className="flex gap-5" aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} to={l.href} className="transition-colors hover:text-gold-300">
                {l.label}
              </Link>
            ))}
            <a
              href="/image-credits.txt"
              className="transition-colors hover:text-gold-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Photo credits
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
