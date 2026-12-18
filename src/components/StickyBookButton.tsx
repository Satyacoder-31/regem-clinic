import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Sticky "Book Consultation" button with a subtle pulse.
 * Hidden on the booking page itself and on large screens (header CTA covers it).
 */
export function StickyBookButton() {
  const { pathname } = useLocation();
  if (pathname === '/book') return null;

  return (
    <Link
      to="/book"
      className={cn(
        'btn-gold fixed bottom-5 right-5 z-40 !rounded-full !px-5 !py-3.5 shadow-gold',
        'animate-pulse-soft lg:hidden',
      )}
      aria-label="Book a consultation"
    >
      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
      Book Consultation
    </Link>
  );
}
