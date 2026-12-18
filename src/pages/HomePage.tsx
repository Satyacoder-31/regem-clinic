import { Hero } from '@/components/home/Hero';
import { Ticker } from '@/components/home/Ticker';
import { Pillars } from '@/components/home/Pillars';
import { DoctorHighlight } from '@/components/home/DoctorHighlight';
import { ConsultationSteps } from '@/components/home/ConsultationSteps';
import { ConditionsCloud } from '@/components/home/ConditionsCloud';
import { TherapiesTeaser } from '@/components/home/TherapiesTeaser';
import { FaqTeaser } from '@/components/home/FaqTeaser';
import { LocationCta } from '@/components/home/LocationCta';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/Reveal';
import { CLINIC, MEDICAL_DISCLAIMER } from '@/lib/constants';

export function HomePage() {
  return (
    <>
      <Seo
        title="ReGenM Clinic | Stem Cell & Regenerative Medicine in Kondapur, Hyderabad"
        description="Stem cell & regenerative therapies, PRP/PRF aesthetics, genetics and day-care procedures under one roof in Kondapur, Hyderabad. Consult Dr. Vijay Bhaskar."
        path="/"
      />
      <Hero />
      <Ticker />
      <Pillars />
      <DoctorHighlight />
      <ConsultationSteps />
      <ConditionsCloud />
      <TherapiesTeaser />
      <FaqTeaser />
      <LocationCta />

      {/* home-page disclaimer strip */}
      <Reveal className="container-x pb-12">
        <p className="rounded-2xl bg-cream-dark/70 px-6 py-4 text-center text-xs leading-relaxed text-charcoal-muted">
          {MEDICAL_DISCLAIMER} Have questions? Call {CLINIC.phones[0].display} or book a
          consultation above.
        </p>
      </Reveal>
    </>
  );
}
