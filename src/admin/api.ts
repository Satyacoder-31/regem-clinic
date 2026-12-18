import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export { isSupabaseConfigured };

export type Role = 'admin' | 'receptionist' | 'doctor';

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
}

export interface Appointment {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  age: number;
  concern: string;
  preferred_date: string;
  preferred_time: string;
  mode: 'in-person' | 'video';
  notes: string | null;
  status: 'New' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface Enquiry {
  id: string;
  created_at: string;
  name: string;
  phone: string | null;
  email: string | null;
  message: string;
  status: 'New' | 'Read' | 'Closed';
  notes: string | null;
}

export interface BlogPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  published: boolean;
}

export interface FaqRow {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  published: boolean;
}

export interface TestimonialRow {
  id: string;
  patient_name: string;
  content: string;
  consent_given: boolean;
  consent_document_url: string | null;
  approved: boolean;
}

export interface ProfileRow {
  id: string;
  full_name: string;
  role: Role;
}

/* ---------------- auth ---------------- */

export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error('BACKEND_NOT_CONFIGURED');
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut() {
  await supabase?.auth.signOut();
}

export async function getProfile(): Promise<Profile | null> {
  if (!supabase) return null;
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;
  const { data } = await supabase.from('profiles').select('*').eq('id', auth.user.id).single();
  return (data as Profile) ?? null;
}

export function onAuthChange(cb: () => void) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange(cb);
  return () => data.subscription.unsubscribe();
}

/* ---------------- CRUD helpers ---------------- */

function mustDb() {
  if (!supabase) throw new Error('BACKEND_NOT_CONFIGURED');
  return supabase;
}

export const db = {
  async appointments(): Promise<Appointment[]> {
    const { data, error } = await mustDb()
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as Appointment[];
  },
  async updateAppointment(id: string, patch: Partial<Appointment>) {
    const { error } = await mustDb().from('appointments').update(patch).eq('id', id);
    if (error) throw error;
  },
  async enquiries(): Promise<Enquiry[]> {
    const { data, error } = await mustDb()
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as Enquiry[];
  },
  async updateEnquiry(id: string, patch: Partial<Enquiry>) {
    const { error } = await mustDb().from('enquiries').update(patch).eq('id', id);
    if (error) throw error;
  },
  async blog(): Promise<BlogPostRow[]> {
    const { data, error } = await mustDb().from('blog_posts').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as BlogPostRow[];
  },
  async upsertBlog(row: Partial<BlogPostRow> & { slug: string; title: string }) {
    const { error } = await mustDb().from('blog_posts').upsert({ ...row, updated_at: new Date().toISOString() });
    if (error) throw error;
  },
  async deleteBlog(id: string) {
    const { error } = await mustDb().from('blog_posts').delete().eq('id', id);
    if (error) throw error;
  },
  async faqs(): Promise<FaqRow[]> {
    const { data, error } = await mustDb().from('faqs').select('*').order('sort_order');
    if (error) throw error;
    return (data ?? []) as FaqRow[];
  },
  async upsertFaq(row: Partial<FaqRow> & { question: string; answer: string }) {
    const { error } = await mustDb().from('faqs').upsert(row);
    if (error) throw error;
  },
  async deleteFaq(id: string) {
    const { error } = await mustDb().from('faqs').delete().eq('id', id);
    if (error) throw error;
  },
  async testimonials(): Promise<TestimonialRow[]> {
    const { data, error } = await mustDb().from('testimonials').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as TestimonialRow[];
  },
  async upsertTestimonial(row: Partial<TestimonialRow>) {
    const { error } = await mustDb().from('testimonials').upsert(row);
    if (error) throw error;
  },
  async deleteTestimonial(id: string) {
    const { error } = await mustDb().from('testimonials').delete().eq('id', id);
    if (error) throw error;
  },
  async settings(): Promise<Record<string, unknown>> {
    const { data, error } = await mustDb().from('site_settings').select('*');
    if (error) throw error;
    return Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
  },
  async saveSetting(key: string, value: unknown) {
    const { error } = await mustDb()
      .from('site_settings')
      .upsert({ key, value, updated_at: new Date().toISOString() });
    if (error) throw error;
  },
};

/** Export rows to a CSV file download (client-side). */
export function toCsv(rows: Record<string, unknown>[], filename: string) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(',')),
  ].join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
