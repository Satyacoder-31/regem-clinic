import { GraduationCap, Stethoscope, BookOpen, Newspaper } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { DOCTOR_PROFILE } from '@/lib/content';
import { CLINIC } from '@/lib/constants';

export function DoctorPage() {
  return (
    <>
      <Seo
        title="Dr. Vijay Bhaskar | ReGenM Clinic Hyderabad"
        description={`${DOCTOR_PROFILE.degrees} — General, Diabetes, Stem Cell and Regenerative Medicine at ReGenM Clinic, Kondapur, Hyderabad.`}
        path="/dr-vijay-bhaskar"
      />
      <PageHero
        eyebrow="Your Doctor"
        title={DOCTOR_PROFILE.name}
        lead={DOCTOR_PROFILE.degrees}
        image="/images/consultation.jpg"
      />

      <section className="container-x section-pad grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal>
          {/* PENDING ASSET: approved portrait photo */}
          <div className="mx-auto max-w-sm overflow-hidden rounded-4xl shadow-card">
            <div className="flex aspect-[4/5] flex-col items-center justify-center bg-brand-gradient text-center text-cream/80">
              <GraduationCap className="h-10 w-10 text-gold-300" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em]">Portrait pending</p>
            </div>
            <div className="bg-cream-light p-5">
              <p className="font-serif text-lg text-maroon-700">{DOCTOR_PROFILE.name}</p>
              <p className="mt-1 text-xs text-charcoal-muted">{DOCTOR_PROFILE.role}</p>
              <p className="mt-3 border-t border-charcoal/10 pt-3 text-xs text-charcoal-muted">
                Medical Council No.: {CLINIC.registration.councilNumber}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-8">
          <div>
            <h2 className="font-serif text-display-md text-charcoal">Profile</h2>
            <p className="mt-4 leading-relaxed text-charcoal-light">{DOCTOR_PROFILE.profile}</p>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-serif text-xl text-charcoal">
              <Stethoscope className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Areas of practice
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {DOCTOR_PROFILE.areasOfPractice.map((a) => (
                <li key={a} className="rounded-2xl border border-charcoal/10 bg-white/70 px-4 py-3 text-sm text-charcoal-light">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-serif text-xl text-charcoal">
              <BookOpen className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Publications
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{DOCTOR_PROFILE.publications}</p>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-serif text-xl text-charcoal">
              <Newspaper className="h-5 w-5 text-gold-500" aria-hidden="true" />
              Media
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{DOCTOR_PROFILE.media}</p>
          </div>
        </Reveal>
      </section>

      <CtaBand heading={`Consult with ${DOCTOR_PROFILE.name}`} />
    </>
  );
}
