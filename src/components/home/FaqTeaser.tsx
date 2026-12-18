import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';

const TEASER_FAQS = [
  {
    q: 'Is stem cell therapy right for me?',
    a: 'That is decided after a doctor-led consultation and evaluation. Suitability is evaluated individually — no therapy is recommended without reviewing your history and reports.',
  },
  {
    q: 'Are these treatments approved or under research?',
    a: 'Some regenerative applications are established; others are considered investigational and follow applicable ICMR and NDCT regulations. Your doctor explains exactly where your option sits.',
  },
  {
    q: 'How soon can results be seen?',
    a: 'Outcomes vary between individuals and depend on the condition and treatment plan. Your doctor sets honest expectations at the consultation itself.',
  },
];

/** FAQ teaser on Home; the full FAQ page arrives in Phase 2. */
export function FaqTeaser() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-x section-pad" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">Questions, Answered Honestly</p>
          <h2 id="faq-heading" className="mt-3 font-serif text-display-lg text-charcoal">
            Frequently asked questions
          </h2>
        </Reveal>

        <div className="mt-10 space-y-4">
          {TEASER_FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.07}>
              <div className="card overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span className="font-serif text-lg text-charcoal">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-charcoal-muted">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-8 text-center">
          <Link to="/faqs" className="btn-outline">
            View all FAQs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
