/**
 * Cloudflare Pages Function — POST /api/notify
 * Sends appointment notification emails via Resend.
 * Set env vars in Pages project settings: RESEND_API_KEY, NOTIFICATION_EMAIL_FROM,
 * NOTIFICATION_EMAILS_TO (comma-separated). Without a key it soft-succeeds.
 */
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export const onRequestPost: PagesFunction<{ RESEND_API_KEY?: string; NOTIFICATION_EMAIL_FROM?: string; NOTIFICATION_EMAILS_TO?: string; NOTIFICATION_EMAILS_BCC?: string }> = async ({
  request,
  env,
}) => {
  if (!env.RESEND_API_KEY) {
    return json({ ok: true, skipped: 'email-not-configured' });
  }

  let body: { type?: string; record?: Record<string, string> };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid payload' }, 400);
  }

  const { type, record } = body;
  if (type !== 'appointment' || !record?.name) {
    return json({ error: 'Invalid payload' }, 400);
  }

  const to = (env.NOTIFICATION_EMAILS_TO ?? 'reception@regenmclinic.example')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const bcc = (env.NOTIFICATION_EMAILS_BCC ?? '').split(',').map((s) => s.trim()).filter(Boolean);

  const lines = [
    'New appointment request on the ReGenM website:',
    '',
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Age: ${record.age}`,
    `Concern: ${record.concern}`,
    `Preferred: ${record.preferred_date} · ${record.preferred_time}`,
    `Mode: ${record.mode}`,
    record.notes ? `Notes: ${record.notes}` : '',
  ].filter(Boolean);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.NOTIFICATION_EMAIL_FROM || 'ReGenM Clinic <bookings@regenmclinic.com>',
      to,
      ...(bcc.length ? { bcc } : {}),
      subject: `New appointment request — ${record.name}`,
      text: lines.join('\n'),
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ ok: false, error: 'provider-error' });
  }
  return json({ ok: true });
};
