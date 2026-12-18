import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { db, type BlogPostRow, type FaqRow, type TestimonialRow } from './api';

const FIELD =
  'w-full rounded-xl border border-charcoal/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none';

/* ------------------------------------------------------------------ */
/* Blog CMS                                                            */
/* ------------------------------------------------------------------ */

export function BlogManager() {
  const [rows, setRows] = useState<BlogPostRow[]>([]);
  const [draft, setDraft] = useState<Partial<BlogPostRow> & { slug: string; title: string }>({
    slug: '',
    title: '',
    excerpt: '',
    body: '',
    category: 'General',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    db.blog().then(setRows).catch(() => setError('Could not load posts.'));
  }, []);

  async function save() {
    try {
      await db.upsertBlog(draft);
      setRows(await db.blog());
      setDraft({ slug: '', title: '', excerpt: '', body: '', category: 'General' });
    } catch {
      setError('Save failed (slug must be unique).');
    }
  }

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal">Blog posts</h1>
      {error && <p className="mt-3 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="card flex items-center justify-between gap-3 p-4">
              <button className="text-left" onClick={() => setDraft(r)}>
                <p className="text-sm font-semibold text-charcoal">{r.title}</p>
                <p className="text-xs text-charcoal-muted">
                  /{r.slug} · {r.category} · {r.published ? 'Published' : 'Draft'}
                </p>
              </button>
              <button
                aria-label="Delete post"
                onClick={async () => {
                  await db.deleteBlog(r.id);
                  setRows(await db.blog());
                }}
                className="text-charcoal-muted hover:text-maroon-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          {rows.length === 0 && <p className="card p-6 text-sm text-charcoal-muted">No posts yet.</p>}
        </div>

        <div className="card space-y-4 p-6">
          <h2 className="font-serif text-xl text-charcoal">{rows.some((r) => r.id === draft.id) ? 'Edit post' : 'New post'}</h2>
          <input placeholder="Title *" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value, slug: draft.slug || e.target.value.toLowerCase().replace(/\W+/g, '-').slice(0, 60) })} className={FIELD} />
          <input placeholder="Slug *" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} className={FIELD} />
          <input placeholder="Category" value={draft.category ?? ''} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className={FIELD} />
          <textarea placeholder="Excerpt" rows={2} value={draft.excerpt ?? ''} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} className={FIELD} />
          <textarea placeholder="Body (paragraphs separated by blank lines)" rows={8} value={draft.body ?? ''} onChange={(e) => setDraft({ ...draft, body: e.target.value })} className={FIELD} />
          <label className="flex items-center gap-2 text-sm text-charcoal-light">
            <input type="checkbox" checked={draft.published ?? false} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} className="h-4 w-4 accent-maroon-600" />
            Published (doctor-reviewed before publishing)
          </label>
          <button onClick={save} className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save post
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ CMS                                                             */
/* ------------------------------------------------------------------ */

export function FaqManager() {
  const [rows, setRows] = useState<FaqRow[]>([]);
  const [draft, setDraft] = useState<Partial<FaqRow> & { question: string; answer: string }>({ question: '', answer: '', category: 'General' });
  const [error, setError] = useState('');

  useEffect(() => {
    db.faqs().then(setRows).catch(() => setError('Could not load FAQs.'));
  }, []);

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal">FAQs</h1>
      {error && <p className="mt-3 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="card flex items-start justify-between gap-3 p-4">
              <button className="text-left" onClick={() => setDraft(r)}>
                <p className="text-sm font-semibold text-charcoal">{r.question}</p>
                <p className="text-xs text-charcoal-muted">{r.published ? 'Published' : 'Hidden'}</p>
              </button>
              <button
                aria-label="Delete FAQ"
                onClick={async () => {
                  await db.deleteFaq(r.id);
                  setRows(await db.faqs());
                }}
                className="text-charcoal-muted hover:text-maroon-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="card space-y-4 p-6">
          <h2 className="font-serif text-xl text-charcoal">{rows.some((r) => r.id === draft.id) ? 'Edit FAQ' : 'New FAQ'}</h2>
          <input placeholder="Question *" value={draft.question} onChange={(e) => setDraft({ ...draft, question: e.target.value })} className={FIELD} />
          <textarea placeholder="Answer *" rows={4} value={draft.answer} onChange={(e) => setDraft({ ...draft, answer: e.target.value })} className={FIELD} />
          <input placeholder="Sort order" type="number" value={draft.sort_order ?? 0} onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })} className={FIELD} />
          <label className="flex items-center gap-2 text-sm text-charcoal-light">
            <input type="checkbox" checked={draft.published ?? true} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} className="h-4 w-4 accent-maroon-600" />
            Published
          </label>
          <button
            onClick={async () => {
              try {
                await db.upsertFaq(draft);
                setRows(await db.faqs());
                setDraft({ question: '', answer: '', category: 'General' });
              } catch {
                setError('Save failed.');
              }
            }}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save FAQ
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials CMS (consent-gated)                                    */
/* ------------------------------------------------------------------ */

export function TestimonialsManager() {
  const [rows, setRows] = useState<TestimonialRow[]>([]);
  const [draft, setDraft] = useState<Partial<TestimonialRow> & { patient_name: string; content: string }>({ patient_name: '', content: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    db.testimonials().then(setRows).catch(() => setError('Could not load testimonials.'));
  }, []);

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal">Testimonials</h1>
      <p className="mt-1 text-sm text-charcoal-muted">
        A testimonial is shown on the public site only when <strong>both</strong> "written consent" and "approved" are checked. Never publish without the consent document on file.
      </p>
      {error && <p className="mt-3 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-charcoal">{r.patient_name}</p>
                <button
                  aria-label="Delete testimonial"
                  onClick={async () => {
                    await db.deleteTestimonial(r.id);
                    setRows(await db.testimonials());
                  }}
                  className="text-charcoal-muted hover:text-maroon-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-charcoal-muted">{r.content}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={r.consent_given}
                    onChange={async (e) => {
                      await db.upsertTestimonial({ id: r.id, consent_given: e.target.checked });
                      setRows(await db.testimonials());
                    }}
                    className="h-3.5 w-3.5 accent-maroon-600"
                  />
                  Written consent
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={r.approved}
                    onChange={async (e) => {
                      await db.upsertTestimonial({ id: r.id, approved: e.target.checked });
                      setRows(await db.testimonials());
                    }}
                    className="h-3.5 w-3.5 accent-maroon-600"
                  />
                  Approved
                </label>
              </div>
            </div>
          ))}
        </div>
        <div className="card space-y-4 p-6">
          <h2 className="font-serif text-xl text-charcoal">Add testimonial</h2>
          <input placeholder="Patient name or initials *" value={draft.patient_name} onChange={(e) => setDraft({ ...draft, patient_name: e.target.value })} className={FIELD} />
          <textarea placeholder="Story *" rows={5} value={draft.content} onChange={(e) => setDraft({ ...draft, content: e.target.value })} className={FIELD} />
          <input placeholder="Consent document URL (storage link)" value={draft.consent_document_url ?? ''} onChange={(e) => setDraft({ ...draft, consent_document_url: e.target.value })} className={FIELD} />
          <button
            onClick={async () => {
              try {
                await db.upsertTestimonial(draft);
                setRows(await db.testimonials());
                setDraft({ patient_name: '', content: '' });
              } catch {
                setError('Save failed.');
              }
            }}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save testimonial
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

export function SettingsManager() {
  const [settings, setSettings] = useState<Record<string, unknown>>({});
  const [hours, setHours] = useState('[{"days":"Monday – Saturday","hours":"10:00 AM – 7:00 PM"}]');
  const [emails, setEmails] = useState('reception@regenmclinic.example');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    db.settings()
      .then((s) => {
        setSettings(s);
        if (s.clinic_hours) setHours(JSON.stringify(s.clinic_hours, null, 0));
        const n = s.notification_emails as { to?: string[] } | undefined;
        if (n?.to) setEmails(n.to.join(', '));
      })
      .catch(() => setError('Could not load settings.'));
  }, []);

  async function save(key: string, value: unknown) {
    try {
      await db.saveSetting(key, value);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setError('Save failed.');
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-3xl text-charcoal">Settings</h1>
      {error && <p className="mt-3 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}
      {saved && <p className="mt-3 rounded-xl bg-green-700/10 px-4 py-3 text-sm text-green-800">Saved.</p>}

      <div className="card mt-6 space-y-5 p-6">
        <div>
          <h2 className="font-serif text-lg text-charcoal">Clinic hours</h2>
          <textarea value={hours} onChange={(e) => setHours(e.target.value)} rows={3} className={`${FIELD} mt-2 font-mono text-xs`} />
          <button onClick={() => save('clinic_hours', JSON.parse(hours))} className="btn-outline mt-3 !px-4 !py-2 !text-xs">
            Save hours
          </button>
        </div>
        <div>
          <h2 className="font-serif text-lg text-charcoal">Notification emails (comma-separated)</h2>
          <input value={emails} onChange={(e) => setEmails(e.target.value)} className={`${FIELD} mt-2`} />
          <button onClick={() => save('notification_emails', { to: emails.split(',').map((s) => s.trim()).filter(Boolean) })} className="btn-outline mt-3 !px-4 !py-2 !text-xs">
            Save emails
          </button>
        </div>
        <p className="text-xs text-charcoal-muted">
          Phone numbers, address and legal copy are code-managed in <code>src/lib/constants.ts</code> to guarantee compliance.
          Raw keys present: {Object.keys(settings).join(', ') || 'none yet'}.
        </p>
      </div>
    </div>
  );
}
