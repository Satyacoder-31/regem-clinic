import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Seo } from '@/components/Seo';

const SUGGESTIONS = [
  { label: 'All therapies', href: '/therapies' },
  { label: 'Book a consultation', href: '/book' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact & directions', href: '/contact' },
];

export function NotFoundPage() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Seo title="Page not found | ReGenM Clinic" description="This page does not exist." />
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient-soft text-maroon-600">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-6">Error 404</p>
      <h1 className="mt-3 font-serif text-display-lg text-charcoal">This page doesn't exist</h1>
      <nav className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Helpful links">
        {SUGGESTIONS.map((s) => (
          <Link key={s.href} to={s.href} className="btn-outline">
            {s.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
