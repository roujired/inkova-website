import type { Lang } from './i18n';
import { LANG_ORDER, NICHE_KEYS, pathFor, type PageKey } from './routes';
import { NICHE_DATA } from '../data/niches';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  CONTACT_MAP_URL,
} from '../data/content';

/** Change this once the custom domain is bought (decisions doc §8.8). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://inkova-website.vercel.app';

const BRAND = 'INKOVA Communication';

type Meta = { title: string; description: string };
type L<T> = Record<Lang, T>;

const META: Partial<Record<PageKey, L<Meta>>> = {
  home: {
    fr: {
      title: 'INKOVA Communication — Agence de communication & impression à Alger',
      description: 'Agence de communication 360° à Alger : impression grand format, PLV, stands, événementiel, identité visuelle, digital et contenu. Partout en Algérie et à l’international.',
    },
    en: {
      title: 'INKOVA Communication — Advertising & printing agency in Algiers, Algeria',
      description: '360° communication agency in Algiers: large-format printing, POS displays, trade-show stands, events, branding, digital and content. Across Algeria and internationally.',
    },
    ar: {
      title: 'INKOVA Communication — وكالة اتصال وطباعة في الجزائر العاصمة',
      description: 'وكالة اتصال متكاملة في الجزائر العاصمة: طباعة كبيرة الحجم، عروض نقاط البيع، أجنحة المعارض، الفعاليات، الهوية البصرية، الرقمي والمحتوى. في كل الجزائر وخارجها.',
    },
    de: {
      title: 'INKOVA Communication — Werbe- & Druckagentur in Algier, Algerien',
      description: '360°-Kommunikationsagentur in Algier: Großformatdruck, POS-Displays, Messestände, Events, Branding, Digital und Content. In ganz Algerien und international.',
    },
  },
  work: {
    fr: { title: 'Réalisations — INKOVA Communication', description: 'Stands, impression, identités visuelles, édition, contenu et événements : une sélection de projets réalisés par INKOVA en Algérie et à l’international.' },
    en: { title: 'Our work — INKOVA Communication', description: 'Stands, printing, visual identities, editorial design, content and events: a selection of projects delivered by INKOVA in Algeria and abroad.' },
    ar: { title: 'أعمالنا — INKOVA Communication', description: 'أجنحة، طباعة، هويات بصرية، تصميم تحريري، محتوى وفعاليات: مختارات من مشاريع أنجزتها INKOVA في الجزائر وخارجها.' },
    de: { title: 'Projekte — INKOVA Communication', description: 'Messestände, Druck, visuelle Identitäten, Editorial Design, Content und Events: eine Auswahl von INKOVA-Projekten in Algerien und international.' },
  },
  about: {
    fr: { title: 'À propos — INKOVA Communication', description: 'INKOVA Communication, agence de communication et d’impression basée à Alger : notre approche, notre réseau de partenaires et nos valeurs.' },
    en: { title: 'About — INKOVA Communication', description: 'INKOVA Communication, a communication and printing agency based in Algiers: our approach, our partner network and our values.' },
    ar: { title: 'من نحن — INKOVA Communication', description: 'INKOVA Communication، وكالة اتصال وطباعة مقرها الجزائر العاصمة: مقاربتنا، شبكة شركائنا وقيمنا.' },
    de: { title: 'Über uns — INKOVA Communication', description: 'INKOVA Communication, Kommunikations- und Druckagentur mit Sitz in Algier: unser Ansatz, unser Partnernetzwerk und unsere Werte.' },
  },
  quote: {
    fr: { title: 'Demander un devis gratuit — INKOVA Communication', description: 'Décrivez votre projet (impression, stand, PLV, identité visuelle, digital…) et recevez un devis gratuit sous 24 à 48 h.' },
    en: { title: 'Request a free quote — INKOVA Communication', description: 'Tell us about your project (printing, stand, POS, branding, digital…) and get a free quote within 24–48 hours.' },
    ar: { title: 'اطلب عرض سعر مجاني — INKOVA Communication', description: 'صف مشروعك (طباعة، جناح، عروض نقاط البيع، هوية بصرية، رقمي…) واحصل على عرض سعر مجاني خلال 24 إلى 48 ساعة.' },
    de: { title: 'Kostenloses Angebot anfragen — INKOVA Communication', description: 'Beschreiben Sie Ihr Projekt (Druck, Messestand, POS, Branding, Digital …) und erhalten Sie innerhalb von 24–48 Stunden ein kostenloses Angebot.' },
  },
  contact: {
    fr: { title: 'Contact — INKOVA Communication, Alger', description: 'Contactez INKOVA Communication : téléphone et WhatsApp +213 667 96 97 58, inkovacommunication@gmail.com, Route de Birtouta, Khraïcia, Alger.' },
    en: { title: 'Contact — INKOVA Communication, Algiers', description: 'Contact INKOVA Communication: phone and WhatsApp +213 667 96 97 58, inkovacommunication@gmail.com, Route de Birtouta, Khraïcia, Algiers.' },
    ar: { title: 'اتصل بنا — INKOVA Communication، الجزائر العاصمة', description: 'تواصل مع INKOVA Communication: الهاتف وواتساب ‎+213 667 96 97 58، inkovacommunication@gmail.com، طريق بيرتوتة، خرايسية، الجزائر العاصمة.' },
    de: { title: 'Kontakt — INKOVA Communication, Algier', description: 'Kontaktieren Sie INKOVA Communication: Telefon und WhatsApp +213 667 96 97 58, inkovacommunication@gmail.com, Route de Birtouta, Khraïcia, Algier.' },
  },
  legal: {
    fr: { title: 'Mentions légales — INKOVA Communication', description: 'Mentions légales du site INKOVA Communication.' },
    en: { title: 'Legal notice — INKOVA Communication', description: 'Legal notice for the INKOVA Communication website.' },
    ar: { title: 'الإشعار القانوني — INKOVA Communication', description: 'الإشعار القانوني لموقع INKOVA Communication.' },
    de: { title: 'Impressum — INKOVA Communication', description: 'Impressum der Website von INKOVA Communication.' },
  },
  privacy: {
    fr: { title: 'Politique de confidentialité — INKOVA Communication', description: 'Comment INKOVA Communication traite les données transmises via ce site.' },
    en: { title: 'Privacy policy — INKOVA Communication', description: 'How INKOVA Communication handles the data sent through this website.' },
    ar: { title: 'سياسة الخصوصية — INKOVA Communication', description: 'كيف تتعامل INKOVA Communication مع البيانات المرسلة عبر هذا الموقع.' },
    de: { title: 'Datenschutzerklärung — INKOVA Communication', description: 'Wie INKOVA Communication die über diese Website übermittelten Daten verarbeitet.' },
  },
};

const CITY: L<string> = { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة', de: 'Algier' };

export function metaFor(key: PageKey, lang: Lang): Meta {
  const direct = META[key]?.[lang];
  if (direct) return direct;
  const niche = NICHE_DATA.find((n) => n.key === key);
  if (niche) {
    return {
      title: `${niche.name[lang]} — ${CITY[lang]} | INKOVA`,
      description: `${niche.intro[lang]}`.slice(0, 158).replace(/\s+\S*$/, '') + '…',
    };
  }
  return { title: BRAND, description: META.home![lang].description };
}

export const OG_LOCALE: L<string> = { fr: 'fr_DZ', en: 'en_US', ar: 'ar_DZ', de: 'de_DE' };

export interface HeadData {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  jsonLd: object[];
  noindex?: boolean;
}

const ORG_ID = `${SITE_URL}/#organization`;

function organization(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: BRAND,
    alternateName: 'INKOVA',
    url: `${SITE_URL}${pathFor('home', lang)}`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_TEL,
    description: META.home![lang].description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Route de Birtouta',
      addressLocality: 'Khraïcia',
      postalCode: '16103',
      addressRegion: 'Alger',
      addressCountry: 'DZ',
    },
    areaServed: [{ '@type': 'Country', name: 'Algeria' }, 'International'],
    knowsLanguage: ['fr', 'ar', 'en', 'de'],
    sameAs: [INSTAGRAM_URL, LINKEDIN_URL, CONTACT_MAP_URL],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: NICHE_DATA.map((n) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: n.name[lang], url: `${SITE_URL}${pathFor(n.key, lang)}` },
      })),
    },
  };
}

function breadcrumb(key: PageKey, lang: Lang, title: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'INKOVA', item: `${SITE_URL}${pathFor('home', lang)}` },
      { '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}${pathFor(key, lang)}` },
    ],
  };
}

export function buildHead(key: PageKey, lang: Lang): HeadData {
  const meta = metaFor(key, lang);
  const canonical = `${SITE_URL}${pathFor(key, lang)}`;
  const alternates = [
    ...LANG_ORDER.map((l) => ({ hreflang: l, href: `${SITE_URL}${pathFor(key, l)}` })),
    { hreflang: 'x-default', href: `${SITE_URL}${pathFor(key, 'fr')}` },
  ];
  const jsonLd: object[] = [organization(lang)];
  const niche = NICHE_DATA.find((n) => n.key === key);
  if (niche) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: niche.name[lang],
      description: niche.intro[lang],
      provider: { '@id': ORG_ID },
      areaServed: [{ '@type': 'Country', name: 'Algeria' }, 'International'],
      url: canonical,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: niche.name[lang],
        itemListElement: [...niche.services, ...(niche.techniques ?? [])].map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title[lang], description: s.desc[lang] },
        })),
      },
    });
  }
  if (key !== 'home') jsonLd.push(breadcrumb(key, lang, meta.title.split(' — ')[0].split(' | ')[0]));
  return { lang, dir: lang === 'ar' ? 'rtl' : 'ltr', title: meta.title, description: meta.description, canonical, alternates, jsonLd };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Serialised <head> tags for the static HTML files. */
export function headToHtml(h: HeadData): string {
  const og = `${SITE_URL}/og/inkova-${h.lang}.png`;
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? `<meta name="robots" content="noindex" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${OG_LOCALE[h.lang]}" />`,
    ...LANG_ORDER.filter((l) => l !== h.lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    ...h.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}

export { NICHE_KEYS };
