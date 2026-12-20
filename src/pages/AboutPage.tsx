import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { ABOUT, DOCTOR_PROFILE } from '@/lib/content';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About ReGenM Clinic | Kondapur, Hyderabad"
        description="The ReGenM story, vision, facility, and safety and sterility standards."
        path="/about"
      />
      <PageHero
        eyebrow="About ReGenM"
        title="A clinic built on evaluation first, promises never"
        lead={ABOUT.story}
        image="/images/clinic-interior.jpg"
      />

      <section className="container-x section-pad grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-8">
            <HeartHandshake className="h-8 w-8 text-gold-500" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-display-md text-charcoal">Our vision</h2>
            <p className="mt-4 leading-relaxed text-charcoal-light">{ABOUT.vision}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card h-full p-8">
            <ShieldCheck className="h-8 w-8 text-gold-500" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-display-md text-charcoal">Safety &amp; sterility</h2>
            <ul className="mt-4 space-y-3">
              {ABOUT.standards.map((s) => (
                <li key={s} className="flex gap-2.5 text-sm leading-relaxed text-charcoal-light">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* PENDING ASSET: real facility photos replace these illustrative samples */}
      <section className="container-x pb-16">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="grid gap-1 sm:grid-cols-3">
              {[
                { src: '/images/clinic-interior.jpg', label: 'Procedure room' },
                { src: '/images/consultation.jpg', label: 'Consultation' },
                { src: '/images/daycare-room.jpg', label: 'Day-care suite' },
              ].map((img) => (
                <figure key={img.label} className="relative">
                  <img
                    src={img.src}
                    alt={`${img.label} — illustrative clinic interior image`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-maroon-900/60 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-cream backdrop-blur">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="border-t border-charcoal/10 bg-cream-light px-6 py-4 text-sm leading-relaxed text-charcoal-muted">
              {ABOUT.facility} <em>(Illustrative images — the clinic's own facility photos will replace these before launch.)</em>
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-4">
        <Reveal>
          <blockquote className="mx-auto max-w-3xl rounded-4xl border border-gold-300/40 bg-cream-dark/60 p-8 text-center">
            <p className="font-serif text-xl italic leading-relaxed text-charcoal sm:text-2xl">
              {DOCTOR_PROFILE.philosophy}
            </p>
            <footer className="mt-4 text-sm font-semibold text-gold-600">— {DOCTOR_PROFILE.name}</footer>
          </blockquote>
          <p className="mt-6 text-center text-sm text-charcoal-muted">
            Meet{' '}
            <Link to="/dr-vijay-bhaskar" className="font-semibold text-maroon-600 underline">
              {DOCTOR_PROFILE.name}
            </Link>
          </p>
        </Reveal>
      </section>

      <div className="h-8" />
      <CtaBand />
    </>
  );
}
