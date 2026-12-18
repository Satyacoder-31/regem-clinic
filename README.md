# ReGenM Clinic — Website

Premium multi-phase build for **ReGenM Clinic**, Kondapur, Hyderabad — regenerative medicine, stem cell therapies, aesthetics, genetics and day-care procedures.

> ⚠️ **Compliance mode is strict.** No "cure / guaranteed / 100% / permanent / detox" claims. Flyer items for cancer (beyond doctor-reviewed supportive care), drug-resistant TB, autism, cerebral palsy, hearing loss and "COVID vaccine detox" are intentionally excluded.

## Status — all 5 phases built (pending clinic-supplied assets & QA)

- [x] Design system (maroon→gold palette, cream base, Playfair Display + Inter, motion tokens)
- [x] Scaffold: Vite + React + TypeScript + Tailwind, React Router, GSAP/ScrollTrigger, Framer Motion, Lenis, Supabase
- [x] Branded preloader, hero parallax + staggered reveal, interactive organ-orbit graphic
- [x] Home page with pillars, doctor highlight, consultation journey, technology explainer, FAQ teaser, map
- [x] Sticky CTA, DPDP consent banner, footer medical disclaimer + registration placeholders
- [x] **Phase 2** — all public pages: About, Doctor, Therapies hub, 13 condition pages (shared compliant template), Aesthetics, Genetics, Day Care, Why ReGenM, Gallery, Patient Stories, Blog + posts, FAQs, Book, Contact, Privacy/Terms/Disclaimer, 404
- [x] **Phase 3** — Supabase schema (`supabase/schema.sql`: appointments, enquiries, CMS tables, consent logs, profiles/roles, full RLS), appointment flow with DPDP consent + WhatsApp fallback, Resend notification hook (`api/notify.ts`)
- [x] **Phase 4** — `/admin` panel: login, roles (admin/receptionist/doctor), dashboard, appointments manager (status/notes/CSV), enquiry inbox, Blog/FAQ/Testimonials CMS (consent-gated), Settings
- [x] **Phase 5** — SEO: JSON-LD (MedicalClinic + Physician), sitemap.xml, robots.txt, OG tags, canonical; bundle code-split (52–74 kB chunks); compliance enforced in copy (`COMPLIANCE` in `src/lib/constants.ts`)
- [ ] Bilingual (Telugu) — deferred; structure ready via constants
- [ ] Final QA after clinic supplies assets below

## Setup

```bash
cd regenm-clinic
npm install
cp .env.example .env.local   # fill in Supabase + Resend keys (Phase 3+)
npm run dev
```

Database: run `supabase/schema.sql` in the Supabase SQL editor (includes RLS + seed content). Deploy: `vercel` (config in `vercel.json` handles SPA rewrites; `/api/notify` runs as a serverless function). Admin usage: see `ADMIN_GUIDE.md`.

## Pending from the clinic (must be supplied before launch)

1. Clinic registration number + Dr. Vijay Bhaskar's medical council number → `src/lib/constants.ts` (`registration`), shown in footer.
2. Real photos: doctor portrait, facility/gallery. Placeholders are clearly marked.
3. Approved treatment descriptions and verified counters (patients consulted / procedures / years of experience) — **counters are intentionally not shown until real numbers are provided.**
4. Written sign-off from Dr. Vijay Bhaskar on all medical content.
5. Google Business Profile link.

## Key files

| Path | Purpose |
| --- | --- |
| `src/lib/constants.ts` | Clinic details, compliance guardrails, phrasing library |
| `tailwind.config.ts` | Design tokens |
| `src/components/OrbitGraphic.tsx` | Interactive organ-system orbit |
| `src/hooks/useLenis.ts` | Smooth scroll wired to GSAP ScrollTrigger |
