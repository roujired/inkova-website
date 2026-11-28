import type { Lang } from './i18n';

/**
 * Single source of truth for every URL of the site (decisions doc §4).
 * FR lives at the root, other languages under /en/, /ar/, /de/.
 * All paths end with a trailing slash (static folders → index.html).
 */
export type PageKey =
  | 'home'
  | 'print'
  | 'events'
  | 'strategy'
  | 'design'
  | 'digital'
  | 'web'
  | 'content'
  | 'work'
  | 'blog'
  | 'about'
  | 'faq'
  | 'quote'
  | 'contact'
  | 'legal'
  | 'privacy';

export const NICHE_KEYS = ['print', 'events', 'strategy', 'design', 'digital', 'web', 'content'] as const;
export type NicheKey = (typeof NICHE_KEYS)[number];

const SLUGS: Record<PageKey, Record<Lang, string>> = {
  home: { fr: '', en: '', ar: '', de: '' },
  print: { fr: 'impression-personnalisation', en: 'printing-personalization', ar: 'printing', de: 'druck-personalisierung' },
  events: { fr: 'evenementiel-branding', en: 'events-experiential-branding', ar: 'events', de: 'events-erlebnismarketing' },
  strategy: { fr: 'strategie-de-marque', en: 'brand-strategy', ar: 'brand-strategy', de: 'markenstrategie' },
  design: { fr: 'design-identite-visuelle', en: 'design-visual-identity', ar: 'design', de: 'design-visuelle-identitaet' },
  digital: { fr: 'marketing-digital', en: 'digital-marketing', ar: 'digital-marketing', de: 'digital-marketing' },
  web: { fr: 'sites-web', en: 'web-design', ar: 'web', de: 'webdesign' },
  content: { fr: 'contenu-production-media', en: 'content-media-production', ar: 'content', de: 'content-produktion' },
  work: { fr: 'realisations', en: 'work', ar: 'work', de: 'projekte' },
  blog: { fr: 'blog', en: 'blog', ar: 'blog', de: 'blog' },
  about: { fr: 'a-propos', en: 'about', ar: 'about', de: 'ueber-uns' },
  faq: { fr: 'faq', en: 'faq', ar: 'faq', de: 'faq' },
  quote: { fr: 'devis', en: 'quote', ar: 'quote', de: 'angebot' },
  contact: { fr: 'contact', en: 'contact', ar: 'contact', de: 'kontakt' },
  legal: { fr: 'mentions-legales', en: 'legal', ar: 'legal', de: 'impressum' },
  privacy: { fr: 'confidentialite', en: 'privacy', ar: 'privacy', de: 'datenschutz' },
};

/**
 * Pages that are built and indexable today. FAQ and Blog get their content
 * in later phases (P3 / P5); until then they are not routed, linked or listed.
 */
export const LIVE_PAGES: PageKey[] = [
  'home',
  ...NICHE_KEYS,
  'work',
  'about',
  'quote',
  'contact',
  'legal',
  'privacy',
];

export const LANG_ORDER: Lang[] = ['fr', 'ar', 'en', 'de'];

export function pathFor(key: PageKey, lang: Lang): string {
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  const slug = SLUGS[key][lang];
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export interface Match {
  key: PageKey;
  lang: Lang;
}

/** Resolve a pathname (with or without trailing slash) to page + language. */
export function matchPath(pathname: string): Match | null {
  const clean = '/' + pathname.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  const parts = clean === '/' ? [] : clean.slice(1).split('/');
  let lang: Lang = 'fr';
  if (parts[0] === 'en' || parts[0] === 'ar' || parts[0] === 'de') {
    lang = parts.shift() as Lang;
  }
  const slug = parts.join('/');
  for (const key of LIVE_PAGES) {
    if (SLUGS[key][lang] === slug) return { key, lang };
  }
  return null;
}

/** Every (page, lang) pair that gets a static HTML file. */
export function allRoutes(): (Match & { path: string })[] {
  const out: (Match & { path: string })[] = [];
  for (const key of LIVE_PAGES) for (const lang of LANG_ORDER) out.push({ key, lang, path: pathFor(key, lang) });
  return out;
}
