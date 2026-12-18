import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { CLINIC } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { scrollToTop } from '@/hooks/useLenis';

const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Therapies', href: '/therapies' },
  { label: 'Dr. Vijay Bhaskar', href: '/dr-vijay-bhaskar' },
  { label: 'Aesthetics', href: '/aesthetics' },
  { label: 'Genetics', href: '/genetics' },
  { label: 'Day Care', href: '/day-care' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-cream/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/" onClick={scrollToTop} className="shrink-0" aria-label="ReGenM Clinic — home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm font-medium text-charcoal-light transition-colors hover:text-maroon-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${CLINIC.phones[0].tel}`}
            className="hidden items-center gap-2 text-sm font-semibold text-maroon-600 hover:text-maroon-700 md:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CLINIC.phones[0].display}
          </a>
          <Link to="/book" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">
            Book Consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={cn(
          'overflow-hidden border-t border-charcoal/10 bg-cream transition-[max-height] duration-300 xl:hidden',
          open ? 'max-h-[480px]' : 'max-h-0 border-t-0',
        )}
      >
        <nav className="container-x flex flex-col py-4" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-charcoal/5 py-3 text-sm font-medium text-charcoal last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/book" onClick={() => setOpen(false)} className="btn-gold mt-4">
            Book Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
