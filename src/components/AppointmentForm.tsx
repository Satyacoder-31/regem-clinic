import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ShieldCheck, AlertCircle } from 'lucide-react';
import { createAppointment, type AppointmentInput } from '@/lib/appointments';
import { CLINIC } from '@/lib/constants';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const FIELD =
  'w-full rounded-2xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25';

export function AppointmentForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [failure, setFailure] = useState<string>('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const input: AppointmentInput = {
      name: String(fd.get('name') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      age: Number(fd.get('age') ?? 0),
      concern: String(fd.get('concern') ?? '').trim(),
      preferred_date: String(fd.get('preferred_date') ?? ''),
      preferred_time: String(fd.get('preferred_time') ?? ''),
      mode: (String(fd.get('mode') ?? 'in-person') as 'in-person' | 'video'),
      notes: String(fd.get('notes') ?? '').trim() || undefined,
    };

    setStatus('submitting');
    const result = await createAppointment(input);

    if (result.ok) {
      setStatus('success');
      form.reset();
      return;
    }

    if (result.message === 'BACKEND_NOT_CONFIGURED') {
      setFailure(
        `Online booking is being set up. Please book directly on WhatsApp at ${CLINIC.phones[0].display} — we'll confirm your slot right away.`,
      );
    } else {
      setFailure('Something went wrong saving your request. Please call or WhatsApp us instead.');
    }
    setStatus('error');
  }

  if (status === 'success') {
    return (
      <div className="card p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-700" aria-hidden="true" />
        <h2 className="mt-5 font-serif text-display-md text-charcoal">Request received</h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
          Thank you. Our reception team will call to confirm your slot. If you need to change
          anything in the meantime, WhatsApp us any time.
        </p>
        <a href={CLINIC.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-7">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp us
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-8 sm:p-10" noValidate={false}>
      <h2 className="font-serif text-display-md text-charcoal">Request an appointment</h2>
      <p className="mt-2 text-sm text-charcoal-muted">
        Fill this in and we'll call to confirm. Details in this form are used only to schedule
        your consultation (see our{' '}
        <Link to="/privacy-policy" className="font-semibold text-maroon-600 underline">
          Privacy Policy
        </Link>
        ).
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Full name *
          </span>
          <input name="name" required minLength={2} className={FIELD} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Phone *
          </span>
          <input
            name="phone"
            required
            type="tel"
            pattern="[0-9+ ]{10,15}"
            className={FIELD}
            placeholder="+91 ..."
            autoComplete="tel"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Age *
          </span>
          <input name="age" required type="number" min={1} max={120} className={FIELD} placeholder="e.g. 42" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Main concern *
          </span>
          <input name="concern" required className={FIELD} placeholder="e.g. Knee pain, hair loss, diabetes review" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Preferred date *
          </span>
          <input name="preferred_date" required type="date" className={FIELD} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
            Preferred time *
          </span>
          <select name="preferred_time" required className={FIELD} defaultValue="">
            <option value="" disabled>
              Select a window
            </option>
            <option>Morning (10 AM – 1 PM)</option>
            <option>Afternoon (1 PM – 4 PM)</option>
            <option>Evening (4 PM – 7 PM)</option>
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
          Consultation type *
        </legend>
        <div className="flex flex-wrap gap-3">
          {(['in-person', 'video'] as const).map((m) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="mode" value={m} defaultChecked={m === 'in-person'} className="peer sr-only" />
              <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-medium text-charcoal-light transition-colors peer-checked:border-maroon-600 peer-checked:bg-maroon-600 peer-checked:text-cream">
                {m === 'in-person' ? 'In-person visit' : 'Video consult'}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-light">
          Anything we should know? (optional)
        </span>
        <textarea name="notes" rows={3} className={cn(FIELD, 'resize-none')} placeholder="Reports you'll bring, ongoing medication, etc." />
      </label>

      {/* DPDP consent */}
      <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-charcoal/10 bg-cream-light p-4">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-maroon-600" />
        <span className="text-xs leading-relaxed text-charcoal-light">
          I consent to ReGenM Clinic contacting me on the details above about this appointment and
          related follow-up, in line with its{' '}
          <Link to="/privacy-policy" className="font-semibold text-maroon-600 underline">
            Privacy Policy
          </Link>{' '}
          and India's DPDP Act, 2023. *
        </span>
      </label>

      {status === 'error' && (
        <p role="alert" className="mt-5 flex gap-2.5 rounded-2xl border border-maroon-200 bg-maroon-50 px-5 py-4 text-sm text-maroon-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {failure}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Request appointment'}
        </button>
        <a
          href={CLINIC.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Or book on WhatsApp
        </a>
      </div>

      <p className="mt-6 flex gap-2 text-xs leading-relaxed text-charcoal-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        Booking a consultation does not mean a treatment will be recommended — suitability is
        evaluated individually by the doctor.
      </p>
    </form>
  );
}
