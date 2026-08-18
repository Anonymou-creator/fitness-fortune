import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

/**
 * Lightweight, dependency-free SEO helper. Sets document title, meta
 * description, canonical URL and Open Graph tags per page. Swap for
 * react-helmet-async if SSR is introduced later.
 */
export function SEO({ title, description, canonicalPath }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | FITNESS FORTUNE Saharanpur`;
    document.title = fullTitle;

    const setMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', description, 'property');

    if (canonicalPath) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `https://www.fitnessfortune.example${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);

  return null;
}
