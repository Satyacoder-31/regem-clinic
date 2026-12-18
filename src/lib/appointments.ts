import { isSupabaseConfigured, supabase } from './supabase';

export interface AppointmentInput {
  name: string;
  phone: string;
  age: number;
  concern: string;
  preferred_date: string;
  preferred_time: string;
  mode: 'in-person' | 'video';
  notes?: string;
}

export interface AppointmentResult {
  ok: boolean;
  id?: string;
  /** Error shown to the user — kept non-technical. */
  message?: string;
}

/**
 * Insert an appointment. Fires the Resend notification hook (api/notify)
 * after a successful insert. If Supabase is not configured (pre-launch),
 * returns ok:false with a WhatsApp fallback so no lead is ever lost.
 */
export async function createAppointment(input: AppointmentInput): Promise<AppointmentResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, message: 'BACKEND_NOT_CONFIGURED' };
  }

  const { data, error } = await supabase
    .from('appointments')
    .insert(input)
    .select('id')
    .single();

  if (error) {
    // PENDING (Phase 3 QA): map common errors (e.g. phone rate-limit) to friendly text.
    return { ok: false, message: 'DB_ERROR' };
  }

  // fire-and-forget email notification (Vercel function)
  try {
    await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'appointment', record: input }),
    });
  } catch {
    // non-fatal: the appointment itself is already stored
  }

  return { ok: true, id: data?.id };
}

export interface EnquiryInput {
  name: string;
  phone?: string;
  email?: string;
  message: string;
}

/** Enquiry inbox insert (Contact page quick form / admin inbox source). */
export async function createEnquiry(input: EnquiryInput): Promise<AppointmentResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, message: 'BACKEND_NOT_CONFIGURED' };
  }
  const { data, error } = await supabase.from('enquiries').insert(input).select('id').single();
  if (error) return { ok: false, message: 'DB_ERROR' };
  return { ok: true, id: data?.id };
}
