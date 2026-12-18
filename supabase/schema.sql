-- ============================================================================
-- ReGenM Clinic — Supabase schema (Phase 3)
-- Run in Supabase SQL editor (or `supabase db push`).
-- Roles: admin > receptionist, doctor. Auth via Supabase Auth (email/password).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Roles / profiles
-- ---------------------------------------------------------------------------
create type app_role as enum ('admin', 'receptionist', 'doctor');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role app_role not null default 'receptionist',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles: read own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles: admins manage" on public.profiles
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- auto-create a profile on signup (defaults to receptionist; promote via SQL/admin)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- helper: is current user staff?
create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid());
$$;

-- ---------------------------------------------------------------------------
-- Appointments
-- ---------------------------------------------------------------------------
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  age int not null check (age between 1 and 120),
  concern text not null,
  preferred_date date not null,
  preferred_time text not null,
  mode text not null default 'in-person' check (mode in ('in-person','video')),
  notes text,
  status text not null default 'New' check (status in ('New','Confirmed','Completed','Cancelled')),
  source text not null default 'website'
);

alter table public.appointments enable row level security;

create policy "appointments: anyone can request" on public.appointments
  for insert with check (true);

create policy "appointments: staff manage" on public.appointments
  for all using (public.is_staff());

-- ---------------------------------------------------------------------------
-- Enquiries
-- ---------------------------------------------------------------------------
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text,
  email text,
  message text not null,
  status text not null default 'New' check (status in ('New','Read','Closed')),
  notes text
);

alter table public.enquiries enable row level security;

create policy "enquiries: anyone can ask" on public.enquiries
  for insert with check (true);

create policy "enquiries: staff manage" on public.enquiries
  for all using (public.is_staff());

-- ---------------------------------------------------------------------------
-- CMS: blog, faqs, gallery, testimonials, doctor, banners
-- ---------------------------------------------------------------------------
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  category text not null default 'General',
  published boolean not null default false,
  published_at date
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General',
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  image_url text not null,
  category text not null default 'Facility',
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  patient_name text not null,
  content text not null,
  -- MANDATORY: no testimonial is published without recorded written consent
  consent_given boolean not null default false,
  consent_document_url text,
  approved boolean not null default false
);

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.blog_posts enable row level security;
alter table public.faqs enable row level security;
alter table public.gallery_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;

-- public read: only published content (and approved+consented testimonials)
create policy "blog: public read published" on public.blog_posts
  for select using (published = true);
create policy "blog: staff manage" on public.blog_posts
  for all using (public.is_staff());

create policy "faqs: public read published" on public.faqs
  for select using (published = true);
create policy "faqs: staff manage" on public.faqs
  for all using (public.is_staff());

create policy "gallery: public read published" on public.gallery_items
  for select using (published = true);
create policy "gallery: staff manage" on public.gallery_items
  for all using (public.is_staff());

create policy "testimonials: public read approved" on public.testimonials
  for select using (approved = true and consent_given = true);
create policy "testimonials: staff manage" on public.testimonials
  for all using (public.is_staff());

create policy "settings: staff manage" on public.site_settings
  for all using (public.is_staff());

-- ---------------------------------------------------------------------------
-- Consent log (cookie banner + form consents; anon insert only)
-- ---------------------------------------------------------------------------
create table public.consent_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  consent_type text not null,          -- 'cookies' | 'appointment_form'
  decision text not null,              -- 'accepted' | 'declined'
  user_agent text
);

alter table public.consent_logs enable row level security;

create policy "consent: anyone can record" on public.consent_logs
  for insert with check (true);

create policy "consent: staff read" on public.consent_logs
  for select using (public.is_staff());

-- ---------------------------------------------------------------------------
-- Seed content
-- ---------------------------------------------------------------------------
insert into public.site_settings (key, value) values
  ('clinic_hours', '[{"days":"Monday – Saturday","hours":"10:00 AM – 7:00 PM"},{"days":"Sunday","hours":"By appointment"}]'),
  ('phones', '[{"display":"+91 90306 78234","tel":"+919030678234","whatsapp":"919030678234"},{"display":"+91 76976 78234","tel":"+917697678234","whatsapp":"917697678234"}]'),
  ('notification_emails', '{"to":["reception@regenmclinic.example"],"bcc":[]}'),
  ('seo', '{"titleSuffix":" | ReGenM Clinic","defaultDescription":"Regenerative medicine, stem cell, aesthetics, genetics and day-care procedures in Kondapur, Hyderabad."}');

insert into public.faqs (question, answer, sort_order) values
  ('What is stem cell therapy?', 'It is an approach that uses the body''s own repair cells or their signals to support healing. Some applications are established; others are being studied and are considered investigational.', 1),
  ('Are these treatments approved?', 'Established uses follow standard medical practice. Applications beyond approved indications are considered investigational and we follow applicable ICMR and NDCT regulations.', 2);

insert into public.blog_posts (slug, title, excerpt, body, category, published, published_at) values
  ('prp-prf-difference', 'PRP vs PRF: What''s the difference, in plain language', 'Both use your blood''s own growth factors — but they are prepared differently. A doctor-reviewed explainer.',
   E'PRP is spun at higher speeds to concentrate platelets, released relatively quickly. PRF is spun more gently, producing a fibrin scaffold that releases growth factors slowly.\n\nWhich suits you depends on the use — your doctor recommends the preparation after assessment.', 'Regenerative Basics', true, '2026-01-12');

-- NOTE: run storage bucket setup for testimonial consent documents if needed:
-- insert into storage.buckets (id, name, public) values ('consent-docs','consent-docs', false);
