import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock, UserCheck } from 'lucide-react';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { BLOG_POSTS } from '@/lib/content';
import { DOCTOR_PROFILE } from '@/lib/content';
import { MEDICAL_DISCLAIMER } from '@/lib/constants';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-serif text-display-lg text-charcoal">Article not found</h1>
        <Link to="/blog" className="btn-outline mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all articles
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo title={`${post.title} | ReGenM Clinic`} description={post.excerpt} path={`/blog/${post.slug}`} />

      <article className="container-x max-w-3xl py-14 sm:py-16">
        <Reveal>
          <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 hover:text-maroon-600">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All articles
          </Link>
          <span className="ml-4 inline-flex items-center rounded-full bg-brand-gradient-soft px-3 py-1 text-xs font-semibold text-maroon-600">
            {post.category}
          </span>
          <h1 className="mt-4 font-serif text-display-lg text-charcoal">{post.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-charcoal-muted">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime} read
            </span>
            <span className="flex items-center gap-1.5">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Reviewed by {DOCTOR_PROFILE.name}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 space-y-6">
            {post.body.map((para, i) => (
              <p key={i} className="leading-relaxed text-charcoal-light">
                {para}
              </p>
            ))}
          </div>
          <p className="mt-10 rounded-2xl bg-cream-dark/70 px-6 py-4 text-xs leading-relaxed text-charcoal-muted">
            {MEDICAL_DISCLAIMER}
          </p>
        </Reveal>
      </article>

      <CtaBand />
    </>
  );
}
