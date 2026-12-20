import { Dna, ClipboardCheck, Users } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { GENETICS_CONTENT } from '@/lib/content';

const ICONS = [Dna, ClipboardCheck, Users];

export function GeneticsPage() {
  return (
    <>
      <Seo
        title="Genetics — Testing & Counselling | ReGenM Clinic Hyderabad"
        description="Responsible genetic testing facilitation and counselling at ReGenM Clinic, Kondapur, Hyderabad — with clear explanation of what results do and do not mean."
        path="/genetics"
      />
      <PageHero
        eyebrow="Genetics"
        title="Testing & counselling, done responsibly"
        lead={GENETICS_CONTENT.intro}
        image="/images/dna-genetics.jpg"
      />

      <section className="container-x section-pad">
        <div className="grid gap-6 md:grid-cols-3">
          {GENETICS_CONTENT.services.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={s.name} delay={i * 0.08}>
                <article className="card card-hover h-full p-7">
                  <Icon className="h-8 w-8 text-maroon-600" aria-hidden="true" />
                  <h2 className="mt-5 font-serif text-xl text-charcoal">{s.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{s.blurb}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12">
          <p className="rounded-2xl border border-maroon-200 bg-maroon-50 px-6 py-4 text-sm leading-relaxed text-maroon-700">
            {GENETICS_CONTENT.note}
          </p>
        </Reveal>
      </section>

      <CtaBand heading="Discuss whether a genetic test is right for you" />
    </>
  );
}
