import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { FAQS } from '@/lib/content';

export function FaqsPage() {
  return (
    <>
      <Seo
        title="FAQs | ReGenM Clinic Kondapur, Hyderabad"
        description="Answers about stem cell therapy, PRP/PRF, approvals, safety, costs and what to expect at ReGenM Clinic."
        path="/faqs"
      />
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered honestly"
        lead="If your question isn't here, call us or send a WhatsApp message — we'd rather explain than advertise."
      />

      <section className="container-x max-w-3xl pb-8 pt-14">
        <Reveal>
          <FaqAccordion items={FAQS} />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
