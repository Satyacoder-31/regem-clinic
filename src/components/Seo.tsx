import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Lightweight SEO helper (no extra dependency).
 * Phase 5 will extend this with JSON-LD LocalBusiness/Physician schema
 * and canonical URLs on the real domain.
 */
export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    document.title = title;
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
    }
    upsertMeta('property', 'og:title', title);
    if (path) upsertMeta('property', 'og:url', path);
  }, [title, description, path]);

  return null;
}
