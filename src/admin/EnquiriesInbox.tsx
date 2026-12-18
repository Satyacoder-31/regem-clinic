import { useEffect, useState } from 'react';
import { db, toCsv, type Enquiry } from './api';

const STATUSES = ['New', 'Read', 'Closed'] as const;

const FIELD =
  'w-full rounded-xl border border-charcoal/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none';

export function EnquiriesInbox() {
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setRows(await db.enquiries());
    } catch {
      setError('Could not load enquiries.');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Enquiry inbox</h1>
          <p className="mt-1 text-sm text-charcoal-muted">{rows.filter((r) => r.status === 'New').length} unread</p>
        </div>
        <button onClick={() => toCsv(rows as unknown as Record<string, unknown>[], 'regenm-enquiries.csv')} className="btn-outline !px-4 !py-2 !text-xs">
          Export CSV
        </button>
      </div>

      {error && <p className="mt-4 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}

      <div className="mt-6 space-y-3">
        {rows.length === 0 && <p className="card p-8 text-center text-sm text-charcoal-muted">No enquiries yet.</p>}
        {rows.map((row) => (
          <div key={row.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-charcoal">{row.name}</p>
                <p className="text-sm text-charcoal-muted">
                  {row.phone && <a href={`tel:${row.phone}`} className="hover:text-maroon-600">{row.phone}</a>}
                  {row.phone && row.email ? ' · ' : ''}
                  {row.email}
                </p>
              </div>
              <select
                value={row.status}
                onChange={async (e) => {
                  try {
                    await db.updateEnquiry(row.id, { status: e.target.value as Enquiry['status'] });
                    await load();
                  } catch {
                    setError('Update failed.');
                  }
                }}
                className={`${FIELD} w-32`}
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-light">{row.message}</p>
            <p className="mt-2 text-xs text-charcoal-muted">
              {new Date(row.created_at).toLocaleString('en-IN')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
