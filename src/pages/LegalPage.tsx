import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { MEDICAL_DISCLAIMER, INVESTIGATIONAL_NOTICE, CLINIC } from '@/lib/constants';

interface Section {
  h: string;
  p: string[];
}

interface LegalContent {
  eyebrow: string;
  title: string;
  lead: string;
  sections: Section[];
}

const PRIVACY: LegalContent = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  lead: `How ${CLINIC.name} collects, uses and protects your information, in line with India's Digital Personal Data Protection (DPDP) Act, 2023.`,
  sections: [
    {
      h: 'What we collect',
      p: [
        'When you book an appointment we collect your name, phone number, age, health concern, and preferred date/time. This is used only to contact you about your consultation and to prepare for it.',
        'Our website uses essential cookies to function. Optional analytics cookies are used only with your consent (see the cookie banner).',
      ],
    },
    {
      h: 'How we use it',
      p: [
        'Appointment details are shared only with clinic staff who need them (reception, the doctor). We use them to schedule, confirm and follow up on your visit.',
        'We never sell your data, and we do not use your health information for advertising.',
      ],
    },
    {
      h: 'Your rights (DPDP Act, 2023)',
      p: [
        'You may ask to access, correct, or erase your personal data, or withdraw consent for its use, by contacting the clinic. Clinical records may be retained where required by medical-record regulations.',
      ],
    },
    {
      h: 'Retention & security',
      p: [
        'Appointment records are retained only as long as needed for care coordination or as required by law. Access is restricted by role-based permissions.',
      ],
    },
    {
      h: 'Contact',
      p: [
        `For any privacy question or request, call ${CLINIC.phones[0].display} or write to us at the clinic address: ${CLINIC.address.full}.`,
      ],
    },
  ],
};

const TERMS: LegalContent = {
  eyebrow: 'Legal',
  title: 'Terms of Use',
  lead: 'The terms that govern your use of this website.',
  sections: [
    {
      h: 'Educational purpose',
      p: ['This website is for information only. It does not create a doctor–patient relationship, and nothing here is a diagnosis or treatment plan.'],
    },
    {
      h: 'No guarantee of outcomes',
      p: ['Treatment suitability is determined after consultation. Outcomes vary between individuals; no result is promised or guaranteed.'],
    },
    {
      h: 'Intellectual property',
      p: ['Content, design and branding on this site belong to ReGenM Clinic and may not be reproduced without permission.'],
    },
    {
      h: 'Governing law',
      p: ['These terms are governed by the laws of India, with jurisdiction in Hyderabad, Telangana.'],
    },
  ],
};

const DISCLAIMER: LegalContent = {
  eyebrow: 'Legal',
  title: 'Medical Disclaimer',
  lead: MEDICAL_DISCLAIMER,
  sections: [
    {
      h: 'Educational information only',
      p: ['Information on this website is educational and not a substitute for medical advice. Always consult a qualified doctor about your specific situation before acting on anything you read here.'],
    },
    {
      h: 'Investigational therapies',
      p: [INVESTIGATIONAL_NOTICE],
    },
    {
      h: 'Emergency care',
      p: ['If you have a medical emergency, call emergency services or go to the nearest hospital immediately. Do not use this website for urgent care.'],
    },
  ],
};

const CONTENT: Record<string, LegalContent> = {
  'privacy-policy': PRIVACY,
  terms: TERMS,
  'medical-disclaimer': DISCLAIMER,
};

export function LegalPage({ page }: { page: 'privacy-policy' | 'terms' | 'medical-disclaimer' }) {
  const content = CONTENT[page];
  return (
    <>
      <Seo title={`${content.title} | ${CLINIC.name}`} description={content.lead} path={`/${page}`} />
      <PageHero eyebrow={content.eyebrow} title={content.title} lead={content.lead} />
      <section className="container-x max-w-3xl py-14">
        <div className="space-y-10">
          {content.sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.05}>
              <section>
                <h2 className="font-serif text-display-md text-charcoal">{s.h}</h2>
                {s.p.map((para, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-charcoal-light">
                    {para}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <p className="text-xs text-charcoal-muted">
            Last updated: December 2026 · {CLINIC.name}, {CLINIC.address.full}
          </p>
        </Reveal>
      </section>
    </>
  );
}
