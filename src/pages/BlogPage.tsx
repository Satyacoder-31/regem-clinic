import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { BLOG_POSTS } from '@/lib/content';

export function BlogPage() {
  return (
    <>
      <Seo
        title="Blog & Health Education | ReGenM Clinic Hyderabad"
        description="Doctor-reviewed articles on regenerative medicine, PRP/PRF, diabetes care and patient education."
        path="/blog"
      />
      <PageHero
        eyebrow="Health Education"
        title="Plain-language articles from the clinic"
        lead="Doctor-reviewed education — what the evidence says, written for patients, not for search engines."
      />

      <section className="container-x section-pad grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.08}>
            <Link to={`/blog/${post.slug}`} className="card card-hover group flex h-full flex-col p-7">
              <span className="inline-flex w-fit items-center rounded-full bg-brand-gradient-soft px-3 py-1 text-xs font-semibold text-maroon-600">
                {post.category}
              </span>
              <h2 className="mt-4 font-serif text-xl leading-snug text-charcoal">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">{post.excerpt}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-charcoal-muted">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
