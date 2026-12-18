import { Link } from 'react-router-dom';
import {
  Activity,
  Baby,
  Bandage,
  Bone,
  Brain,
  Droplets,
  Eye,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  ArrowUpRight,
} from 'lucide-react';
import { CONDITIONS } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

const ICONS: Record<string, typeof Bone> = {
  'knee-joint': Bone,
  'hair-skin': Sparkles,
  'wound-care': Bandage,
  fertility: Users,
  'sexual-wellness': HeartHandshake,
  'nerve-tissue-repair': Activity,
  autoimmune: ShieldCheck,
  'lifestyle-diabetes': Droplets,
  neurodegenerative: Brain,
  'eye-disorders': Eye,
  'vascular-migraine': Zap,
  'developmental-delay': Baby,
  'de-addiction': HeartPulse,
};

/**
 * One-tap chip cloud of every condition page — quick orientation for visitors
 * and strong internal linking for SEO.
 */
export function ConditionsCloud() {
  return (
    <section className="section-pad bg-cream-dark/50" aria-labelledby="areas-heading">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Explore By Concern</p>
          <h2 id="areas-heading" className="mt-3 font-serif text-display-lg text-charcoal">
            Every area we evaluate, <span className="text-brand-gradient">in one view</span>
          </h2>
          <p className="mt-4 text-charcoal-muted">
            Each page explains how therapy is being used or studied for that concern, who may be
            considered, and what to expect — suitability is always evaluated individually.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {CONDITIONS.map((c, i) => {
            const Icon = ICONS[c.slug];
            return (
              <Reveal key={c.slug} delay={(i % 7) * 0.04} as="span">
                <Link
                  to={`/conditions/${c.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-charcoal/10 bg-white/80 px-5 py-2.5 text-sm font-medium text-charcoal shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon-600 hover:bg-maroon-600 hover:text-cream"
                >
                  <Icon className="h-4 w-4 text-gold-500 transition-colors group-hover:text-gold-300" aria-hidden="true" />
                  {c.shortTitle}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-8 text-center">
          <p className="text-xs text-charcoal-muted">
            Not sure which applies to you? A consultation will map it out —{' '}
            <Link to="/book" className="font-semibold text-maroon-600 underline">
              book one here
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
