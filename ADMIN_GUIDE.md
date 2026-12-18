# ReGenM Clinic — Admin Guide

A short guide for clinic staff using the website's admin panel at **/admin**.

## 1. First login

1. Open `https://<your-domain>/admin` (or `http://localhost:5173/admin` locally).
2. Log in with the email + password created in **Supabase → Authentication → Users → Add user**.
3. The first account is a normal staff account. To make it an **admin**, run in the Supabase SQL editor:

   ```sql
   update public.profiles set role = 'admin' where id = '<user-uuid>';
   ```

   Then refresh the admin page.

## 2. Roles

| Role | What they can do |
| --- | --- |
| Admin | Everything, including promoting other staff and all settings |
| Receptionist | Appointments, enquiries, daily CMS |
| Doctor | Appointments, enquiries, CMS review (publication approval) |

Permissions are enforced server-side by Supabase Row Level Security — the UI only reflects them.

## 3. Daily flow for reception

1. **Appointments** — every website booking appears with status **New**.
2. Call the patient, then set status to **Confirmed** (use **WhatsApp** shortcut to message them).
3. Use the notes box for anything discussed (clicks save when you click away).
4. After the visit: **Completed**. No-shows/reschedules: **Cancelled**.
5. **Enquiries** — WhatsApp/call questions can be logged here; mark **Read → Closed**.

Export to CSV from either screen for reporting.

## 4. CMS rules (important — compliance)

- **Blog posts**: must be reviewed by Dr. Vijay Bhaskar before ticking "Published".
- **Testimonials**: may be shown publicly ONLY when both "Written consent" and "Approved" are ticked, and the consent document is on file. No exceptions.
- **FAQs**: same review rule; use compliant language (no "cure/guaranteed/100%/permanent/detox" claims).
- Conditions/therapy page copy lives in code (`src/lib/constants.ts`, `src/lib/content.ts`) and changes go through the developer — this is deliberate, so medical claims are always doctor-reviewed.

## 5. Settings

Clinic hours and notification emails are editable in **Settings**. Phone numbers, address, and legal text are code-managed for compliance safety.

## 6. If something looks empty

If lists show errors, check that `.env` has the Supabase URL + anon key, `supabase/schema.sql` was run, and your account has a row in `profiles` with the right role.
