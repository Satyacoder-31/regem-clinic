import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client (Phase 3: appointments, CMS, auth).
 * Returns null when env vars are absent so the site still renders
 * in Phase 1/2 without a configured backend.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = supabase !== null;
