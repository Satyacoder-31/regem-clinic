import { useEffect, useMemo, useState } from 'react';
import { Download, Save } from 'lucide-react';
import { db, toCsv, type Appointment } from './api';

const STATUSES = ['New', 'Confirmed', 'Completed', 'Cancelled'] as const;

const FIELD =
  'w-full rounded-xl border border-charcoal/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none';

export function AppointmentsManager() {
  const [rows, setRows] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'All' | (typeof STATUSES)[number]>('All');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setRows(await db.appointments());
    } catch {
      setError('Could not load appointments. Check Supabase configuration and your role.');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const visible = useMemo(
    () => (filter === 'All' ? rows : rows.filter((r) => r.status === filter)),
    [rows, filter],
  );

  async function patch(row: Appointment, changes: Partial<Appointment>) {
    setBusyId(row.id);
    try {
      await db.updateAppointment(row.id, changes);
      await load();
    } catch {
      setError('Update failed — check your permissions.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Appointments</h1>
          <p className="mt-1 text-sm text-charcoal-muted">{rows.length} total · status changes are logged by Supabase</p>
        </div>
        <div className="flex gap-2">
          {(['All', ...STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === s ? 'bg-maroon-600 text-cream' : 'bg-white text-charcoal-muted hover:text-charcoal'
              }`}
            >
              {s}
            </button>
          ))}
          <button
            onClick={() => toCsv(visible as unknown as Record<string, unknown>[], 'regenm-appointments.csv')}
            className="btn-outline !px-4 !py-2 !text-xs"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CSV
          </button>
        </div>
      </div>

      {error && <p className="mt-4 rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}

      <div className="mt-6 space-y-3">
        {visible.length === 0 && <p className="card p-8 text-center text-sm text-charcoal-muted">No appointments {filter === 'All' ? 'yet' : 'with this status'}.</p>}
        {visible.map((row) => (
          <div key={row.id} className="card grid gap-4 p-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <p className="font-semibold text-charcoal">{row.name}</p>
              <p className="text-sm text-charcoal-muted">
                <a href={`tel:${row.phone}`} className="hover:text-maroon-600">{row.phone}</a> · {row.age} yrs
              </p>
              <p className="mt-1 text-xs text-charcoal-muted">
                {row.preferred_date} · {row.preferred_time} · {row.mode === 'video' ? 'Video' : 'In-person'}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-charcoal">{row.concern}</p>
              <textarea
                defaultValue={row.notes ?? ''}
                placeholder="Internal notes…"
                className={`${FIELD} mt-2`}
                rows={2}
                onBlur={(e) => e.target.value !== (row.notes ?? '') && patch(row, { notes: e.target.value })}
              />
            </div>
            <div className="flex flex-col justify-between gap-3">
              <select
                value={row.status}
                disabled={busyId === row.id}
                onChange={(e) => patch(row, { status: e.target.value as Appointment['status'] })}
                className={FIELD}
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <a href={`https://wa.me/${row.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-outline !px-3 !py-1.5 !text-xs">
                  WhatsApp
                </a>
                {busyId === row.id && <Save className="h-4 w-4 animate-pulse text-gold-500" aria-hidden="true" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
