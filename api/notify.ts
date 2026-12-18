import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Notification hook — sends confirmation emails via Resend.
 * Runs on Vercel serverless (/api/notify). RESEND_API_KEY lives only
 * server-side; the anon key never exposes it.
 *
 * Body: { type: 'appointment', record: { name, phone, preferred_date, ... } }
 */

const FROM = process.env.NOTIFICATION_EMAIL_FROM || 'ReGenM Clinic <bookings@regenmclinic.com>';

function toList(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  // Soft-success when email isn't configured: the appointment is still saved.
  if (!apiKey) {
    return res.status(200).json({ ok: true, skipped: 'email-not-configured' });
  }

  const { type, record } = req.body ?? {};
  if (type !== 'appointment' || !record?.name) {
    return res.status(400).json({ error: 'Invalid payload' });
  }

  const recipients = [...toList(process.env.NOTIFICATION_EMAILS_TO), ...toList(process.env.NOTIFICATION_EMAILS_BCC)];

  const lines = [
    `New appointment request on the ReGenM website:`,
    ``,
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Age: ${record.age}`,
    `Concern: ${record.concern}`,
    `Preferred: ${record.preferred_date} · ${record.preferred_time}`,
    `Mode: ${record.mode}`,
    record.notes ? `Notes: ${record.notes}` : '',
  ].filter(Boolean);

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: recipients.length ? recipients : ['reception@regenmclinic.example'],
        subject: `New appointment request — ${record.name}`,
        text: lines.join('\n'),
      }),
    });

    if (!resp.ok) {
      const body = await resp.text();
      console.error('Resend error', resp.status, body);
      return res.status(200).json({ ok: false, error: 'provider-error' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('notify failed', err);
    return res.status(200).json({ ok: false, error: 'send-failed' });
  }
}
