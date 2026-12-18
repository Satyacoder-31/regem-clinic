import { useEffect, useState, type ReactNode } from 'react';
import { Lock } from 'lucide-react';
import { getProfile, onAuthChange, signIn, signOut, isSupabaseConfigured, type Profile } from './api';

const FIELD =
  'w-full rounded-2xl border border-charcoal/15 bg-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none';

/** Auth gate + profile context for /admin. RLS enforces real permissions server-side. */
export function useAdminAuth() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    getProfile()
      .then((p) => alive && setProfile(p))
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    const unsub = onAuthChange(() => {
      getProfile()
        .then((p) => alive && setProfile(p))
        .catch(() => alive && setProfile(null));
    });
    return () => {
      alive = false;
      unsub();
    };
  }, []);

  return { profile, loading };
}

export function AdminLogin({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!isSupabaseConfigured) {
    return (
      <div className="card mx-auto max-w-md p-10 text-center">
        <h1 className="font-serif text-2xl text-charcoal">Admin not configured</h1>
        <p className="mt-3 text-sm text-charcoal-muted">
          Connect Supabase (see <code>.env.example</code> and <code>supabase/schema.sql</code>) to
          enable the admin panel.
        </p>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
      onDone();
    } catch {
      setError('Login failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card mx-auto max-w-md p-10">
      <Lock className="h-8 w-8 text-gold-500" aria-hidden="true" />
      <h1 className="mt-4 font-serif text-2xl text-charcoal">Staff login</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={FIELD}
          autoComplete="email"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className={FIELD}
          autoComplete="current-password"
        />
        {error && <p className="text-sm text-maroon-600">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

export function RequireRole({ profile, roles, children }: { profile: Profile | null; roles: Profile['role'][]; children: ReactNode }) {
  if (!profile) return null;
  if (!roles.includes(profile.role)) {
    return <p className="card p-8 text-sm text-charcoal-muted">Your role does not have access to this section.</p>;
  }
  return <>{children}</>;
}

export { signOut };
