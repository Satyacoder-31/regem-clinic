import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'regenm-cookie-consent';

/**
 * Cookie + data-privacy consent banner (DPDP Act 2023 aware).
 * Choice is stored locally; a real consent log lands with Supabase in Phase 3.
 */
export function ConsentBanner() {
  const [choice, setChoice] = useState<string | null>(STORAGE_KEY in localStorage ? '' : null);

  useEffect(() => {
    setChoice(localStorage.getItem(STORAGE_KEY) ?? (STORAGE_KEY in localStorage ? '' : null));
  }, []);

  const decide = (value: 'accepted' | 'declined') => {
    localStorage.setItem(STORAGE_KEY, value);
    setChoice(value);
  };

  return (
    <AnimatePresence>
      {choice === null && (
        <motion.div
          className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-3xl rounded-2xl border border-charcoal/10 bg-white/95 p-4 shadow-soft backdrop-blur sm:inset-x-6 sm:px-6"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          role="dialog"
          aria-label="Cookie and privacy notice"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Cookie className="hidden h-6 w-6 shrink-0 text-gold-500 sm:block" aria-hidden="true" />
            <p className="flex-1 text-xs leading-relaxed text-charcoal-light">
              We use essential cookies to run this site and, with your consent, basic analytics to
              improve it. Appointment details you submit are used only to contact you about your
              consultation, per our{' '}
              <Link to="/privacy-policy" className="font-semibold text-maroon-600 underline">
                Privacy Policy
              </Link>{' '}
              and India&apos;s DPDP Act 2023.
            </p>
            <div className="flex shrink-0 gap-2">
              <button type="button" className="btn-outline !px-4 !py-2 !text-xs" onClick={() => decide('declined')}>
                Decline
              </button>
              <button type="button" className="btn-primary !px-4 !py-2 !text-xs" onClick={() => decide('accepted')}>
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
