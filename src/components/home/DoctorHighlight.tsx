import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { CLINIC } from '@/lib/constants';
import { Reveal } from '@/components/Reveal';

/**
 * Doctor highlight.
 * PENDING ASSET: portrait photo of Dr. Vijay Bhaskar (with his approval).
 */
export function DoctorHighlight() {
  return (
    <section className="section-pad bg-cream-dark/60" aria-labelledby="doctor-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal>
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-4xl bg-brand-gradient shadow-card">
            {/* clip-path style reveal placeholder frame */}
            <div className="aspect-[4/5] w-full bg-gradient-to-br from-maroon-600/80 to-gold-500/60">
              <div className="flex h-full items-center justify-center text-center text-cream/80">
                <div>
                  <GraduationCap className="mx-auto h-10 w-10 text-gold-300" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em]">
                    Portrait photo pending
                  </p>
                  <p className="mt-1 text-[0.65rem] opacity-75">
                    to be supplied &amp; approved by the doctor
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-cream/90 p-4 backdrop-blur">
              <p className="font-serif text-lg text-maroon-700">{CLINIC.doctor.name}</p>
              <p className="text-xs text-charcoal-muted">{CLINIC.doctor.degrees}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="eyebrow">Meet Your Doctor</p>
          <h2 id="doctor-heading" className="mt-3 font-serif text-display-lg text-charcoal">
            {CLINIC.doctor.name}
          </h2>
          <p className="mt-2 text-sm font-semibold text-gold-600">{CLINIC.doctor.degrees}</p>
          <p className="mt-1 text-sm text-charcoal-muted">{CLINIC.doctor.role}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal-light">
            Dr. Vijay Bhaskar leads every consultation personally — reviewing your history,
            reports and goals before any therapy is recommended. Regenerative options are
            discussed candidly: what is established, what is{' '}
            <em>being studied</em>, and what is realistic for you.
          </p>
          <blockquote className="mt-7 border-l-2 border-gold-400 pl-5">
            <p className="font-serif text-lg italic leading-relaxed text-charcoal">
              “My job is to tell you what the evidence supports, what it doesn’t, and what your
              realistic options are.”
            </p>
            <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              — {CLINIC.doctor.name}
            </footer>
          </blockquote>
          <Link to="/dr-vijay-bhaskar" className="btn-outline mt-7">
            View full profile
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
