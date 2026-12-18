import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Inbox,
  FileText,
  HelpCircle,
  Quote,
  Settings,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import { AdminLogin, useAdminAuth, signOut } from './auth';
import { AppointmentsManager } from './AppointmentsManager';
import { EnquiriesInbox } from './EnquiriesInbox';
import { BlogManager, FaqManager, TestimonialsManager, SettingsManager } from './CmsManagers';
import { db, type Appointment, type Enquiry } from './api';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/utils';

type Tab =
  | 'dashboard'
  | 'appointments'
  | 'enquiries'
  | 'blog'
  | 'faqs'
  | 'testimonials'
  | 'settings';

const NAV: { id: Tab; label: string; icon: typeof CalendarDays }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'blog', label: 'Blog CMS', icon: FileText },
  { id: 'faqs', label: 'FAQs CMS', icon: HelpCircle },
  { id: 'testimonials', label: 'Testimonials', icon: Quote },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function Dashboard({ onOpen }: { onOpen: (tab: Tab) => void }) {
  const [appts, setAppts] = useState<Appointment[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    db.appointments().then(setAppts).catch(() => {});
    db.enquiries().then(setEnquiries).catch(() => {});
  }, []);

  const newAppts = appts.filter((a) => a.status === 'New').length;
  const newEnq = enquiries.filter((e) => e.status === 'New').length;

  const cards = [
    { label: 'Appointments', value: appts.length, sub: `${newAppts} new`, tab: 'appointments' as Tab },
    { label: 'Enquiries', value: enquiries.length, sub: `${newEnq} unread`, tab: 'enquiries' as Tab },
    { label: 'Completed', value: appts.filter((a) => a.status === 'Completed').length, sub: 'all time', tab: 'appointments' as Tab },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal">Dashboard</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {cards.map((c) => (
          <button key={c.label} onClick={() => onOpen(c.tab)} className="card card-hover p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal-muted">{c.label}</p>
            <p className="mt-3 font-serif text-4xl text-charcoal">{c.value}</p>
            <p className="mt-1 text-sm text-gold-600">{c.sub}</p>
          </button>
        ))}
      </div>
      <div className="card mt-8 p-6">
        <h2 className="font-serif text-lg text-charcoal">Website traffic</h2>
        <p className="mt-2 text-sm text-charcoal-muted">
          Connect an analytics provider (e.g. Plausible or GA4 with cookie-consent gating) in Phase 5 QA —
          traffic is intentionally not tracked until the consent banner approves it.
        </p>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const { profile, loading } = useAdminAuth();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  if (loading) {
    return <div className="container-x py-24 text-center text-sm text-charcoal-muted">Loading…</div>;
  }

  if (!profile) {
    return (
      <div className="container-x py-16">
        <AdminLogin onDone={() => setTab('dashboard')} />
        <p className="mt-6 text-center text-sm text-charcoal-muted">
          <Link to="/" className="font-semibold text-maroon-600 underline">
            ← Back to website
          </Link>
        </p>
      </div>
    );
  }

  const content: Record<Tab, React.ReactNode> = {
    dashboard: <Dashboard onOpen={setTab} />,
    appointments: <AppointmentsManager />,
    enquiries: <EnquiriesInbox />,
    blog: <BlogManager />,
    faqs: <FaqManager />,
    testimonials: <TestimonialsManager />,
    settings: <SettingsManager />,
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="container-x flex gap-8 py-8">
        {/* sidebar */}
        <aside
          className={cn(
            'w-64 shrink-0',
            'max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:w-72 max-lg:bg-cream max-lg:p-6 max-lg:shadow-soft',
            !menuOpen && 'max-lg:hidden',
          )}
        >
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="Back to website">
              <Logo />
            </Link>
            <button className="lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-8 space-y-1" aria-label="Admin">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setMenuOpen(false);
                }}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors',
                  tab === item.id ? 'bg-maroon-600 text-cream' : 'text-charcoal-light hover:bg-cream-dark',
                )}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-10 border-t border-charcoal/10 pt-5">
            <p className="text-xs text-charcoal-muted">
              {profile.full_name || 'Staff'} · <span className="capitalize">{profile.role}</span>
            </p>
            <button
              onClick={() => void signOut()}
              className="mt-3 flex items-center gap-2 text-sm font-semibold text-maroon-600 hover:text-maroon-700"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <button className="btn-outline mb-6 !px-4 !py-2 !text-xs lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu className="h-4 w-4" aria-hidden="true" />
            Admin menu
          </button>
          {content[tab]}
        </main>
      </div>
    </div>
  );
}
