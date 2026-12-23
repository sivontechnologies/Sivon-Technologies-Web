import { useEffect } from 'react';

/**
 * Updates document title, meta description, canonical URL, Open Graph,
 * and Twitter tags per route.
 */
export default function SeoHead({ title, description, path = '/' }) {
  useEffect(() => {
    const url = `https://www.sivontechnologies.com${path}`;
    document.title = title;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description, path]);

  return null;
}
