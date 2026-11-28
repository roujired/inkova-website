import { useEffect } from 'react';
import { buildHead, OG_LOCALE } from '../lib/seo';
import type { Match } from '../lib/routes';

/**
 * Static HTML already ships the right <head> for every URL (pre-rendering).
 * This keeps it in sync when navigating client-side between pages.
 */
function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export default function HeadSync({ match }: { match: Match | null }) {
  useEffect(() => {
    if (!match) {
      document.title = '404 — INKOVA Communication';
      return;
    }
    const h = buildHead(match.key, match.lang, match.param);
    document.title = h.title;
    setMeta('meta[name="description"]', 'content', h.description);
    setMeta('link[rel="canonical"]', 'href', h.canonical);
    for (const a of h.alternates) setMeta(`link[rel="alternate"][hreflang="${a.hreflang}"]`, 'href', a.href);
    setMeta('meta[property="og:title"]', 'content', h.title);
    setMeta('meta[property="og:description"]', 'content', h.description);
    setMeta('meta[property="og:url"]', 'content', h.canonical);
    setMeta('meta[property="og:locale"]', 'content', OG_LOCALE[h.lang]);
    setMeta('meta[name="twitter:title"]', 'content', h.title);
    setMeta('meta[name="twitter:description"]', 'content', h.description);
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    for (const j of h.jsonLd) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(j);
      document.head.appendChild(s);
    }
  }, [match?.key, match?.lang, match?.param]);
  return null;
}
