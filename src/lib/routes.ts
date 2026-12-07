import type { Lang } from './i18n';
import { SERVICES, serviceByKey } from '../data/services';
import { PUBLIC_WORK } from '../data/work';
import { POSTS } from '../data/blog';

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
  | 'fitout'
  | 'security'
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
  | 'privacy'
  | 'service'
  | 'case'
  | 'post';

export const NICHE_KEYS = ['print', 'events', 'strategy', 'design', 'digital', 'web', 'content', 'fitout', 'security'] as const;
export type NicheKey = (typeof NICHE_KEYS)[number];

const SLUGS: Record<PageKey, Record<Lang, string>> = {
  home: { fr: '', en: '', ar: '', de: '' },
  print: { fr: 'impression-personnalisation', en: 'printing-personalization', ar: 'printing', de: 'druck-personalisierung' },
  events: { fr: 'evenementiel-branding', en: 'events-experiential-branding', ar: 'events', de: 'events-erlebnismarketing' },
  strategy: { fr: 'strategie-de-marque', en: 'brand-strategy', ar: 'brand-strategy', de: 'markenstrategie' },
  fitout: { fr: 'amenagement-interieur-exterieur', en: 'interior-exterior-fit-out', ar: 'fit-out', de: 'innen-aussenausbau' },
  security: { fr: 'videosurveillance-securite', en: 'cctv-security', ar: 'cctv', de: 'videoueberwachung' },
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
  service: { fr: '', en: '', ar: '', de: '' },
  case: { fr: '', en: '', ar: '', de: '' },
  post: { fr: '', en: '', ar: '', de: '' },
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
  'faq',
  'quote',
  'contact',
  'legal',
  'privacy',
];

export const LANG_ORDER: Lang[] = ['fr', 'ar', 'en', 'de'];

/** Blog is French-only until the translations are approved (decisions doc §7). */
export const BLOG_LANGS: Lang[] = ['fr', 'en', 'ar', 'de'];

/** Languages in which a page exists (used for hreflang, sitemap and the language switch). */
export function langsFor(key: PageKey): Lang[] {
  return key === 'blog' || key === 'post' ? BLOG_LANGS : LANG_ORDER;
}

export function pathFor(key: PageKey, lang: Lang, param?: string): string {
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  if (key === 'service' && param) {
    const s = serviceByKey(param)!;
    return `${prefix}/${SLUGS[s.niche][lang]}/${s.slug[lang]}/`;
  }
  if (key === 'case' && param) return `${prefix}/${SLUGS.work[lang]}/${param}/`;
  if (key === 'post' && param) return `${prefix}/${SLUGS.blog[lang]}/${param}/`;
  const slug = SLUGS[key][lang];
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export interface Match {
  key: PageKey;
  lang: Lang;
  /** service key or case-study slug */
  param?: string;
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
  if (BLOG_LANGS.includes(lang) && slug === SLUGS.blog[lang]) return { key: 'blog', lang };
  if (parts.length === 2) {
    if (BLOG_LANGS.includes(lang) && parts[0] === SLUGS.blog[lang] && POSTS.some((p) => p.slug === parts[1])) return { key: 'post', lang, param: parts[1] };
    if (parts[0] === SLUGS.work[lang] && PUBLIC_WORK.some((w) => w.slug === parts[1])) return { key: 'case', lang, param: parts[1] };
    const svc = SERVICES.find((s) => SLUGS[s.niche][lang] === parts[0] && s.slug[lang] === parts[1]);
    if (svc) return { key: 'service', lang, param: svc.key };
  }
  return null;
}

/** Every (page, lang) pair that gets a static HTML file. */
export function allRoutes(): (Match & { path: string })[] {
  const out: (Match & { path: string })[] = [];
  for (const key of LIVE_PAGES) for (const lang of LANG_ORDER) out.push({ key, lang, path: pathFor(key, lang) });
  for (const s of SERVICES) for (const lang of LANG_ORDER) out.push({ key: 'service', lang, param: s.key, path: pathFor('service', lang, s.key) });
  for (const w of PUBLIC_WORK) for (const lang of LANG_ORDER) out.push({ key: 'case', lang, param: w.slug, path: pathFor('case', lang, w.slug) });
  for (const lang of BLOG_LANGS) {
    out.push({ key: 'blog', lang, path: pathFor('blog', lang) });
    for (const p of POSTS) out.push({ key: 'post', lang, param: p.slug, path: pathFor('post', lang, p.slug) });
  }
  return out;
}
