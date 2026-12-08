import { termsFor } from '../data/searchTerms';
import type { Lang } from './i18n';
import { NICHE_KEYS, langsFor, pathFor, type PageKey } from './routes';
import { postBySlug } from '../data/blog';
import { NICHE_DATA } from '../data/niches';
import { SERVICES, serviceByKey } from '../data/services';
import { PUBLIC_WORK, workBySlug, mediaUrl } from '../data/work';
import { FAQ } from '../data/faq';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  CONTACT_MAP_URL,
} from '../data/content';

/** Change this once the custom domain is bought (decisions doc §8.8). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://inkova-communication.netlify.app';

const BRAND = 'INKOVA Communication';

type Meta = { title: string; description: string };
type L<T> = Record<Lang, T>;

const META: Partial<Record<PageKey, L<Meta>>> = {
  home: {
    fr: {
      title: 'INKOVA Communication — Agence de communication & impression à Alger',
      description: 'Agence 360° à Alger : design, impression grand format, PLV, stands, événementiel, aménagement d’espaces et vidéosurveillance. Algérie et international.',
    },
    en: {
      title: 'INKOVA Communication — Advertising & printing agency, Algiers',
      description: '360° agency in Algiers: design, large-format printing, POS displays, booths, events, interior fit-out and CCTV installation. Algeria and international.',
    },
    ar: {
      title: 'INKOVA Communication — وكالة اتصال وطباعة في الجزائر العاصمة',
      description: 'وكالة متكاملة في الجزائر العاصمة: تصميم، طباعة كبيرة الحجم، وسائل العرض، أجنحة المعارض، الفعاليات، تهيئة الفضاءات والمراقبة بالفيديو. في كل الجزائر وخارجها.',
    },
    de: {
      title: 'INKOVA Communication — Werbe- & Druckagentur in Algier, Algerien',
      description: '360°-Agentur in Algier: Design, Großformatdruck, POS-Displays, Messestände, Events, Innenausbau und Videoüberwachung. In ganz Algerien und international.',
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
  faq: {
    fr: { title: 'FAQ : devis, délais, impression et livraison | INKOVA', description: 'Délais, devis, impression, livraison en Algérie et à l’international : les réponses aux questions les plus fréquentes.' },
    en: { title: 'FAQ: quotes, lead times, printing, delivery | INKOVA', description: 'Lead times, quotes, printing, delivery in Algeria and abroad: answers to the most common questions.' },
    ar: { title: 'الأسئلة الشائعة — INKOVA Communication', description: 'الآجال، عروض الأسعار، الطباعة، التوصيل في الجزائر وخارجها: إجابات عن أكثر الأسئلة شيوعًا.' },
    de: { title: 'FAQ: Angebote, Lieferzeiten, Druck, Versand | INKOVA', description: 'Lieferzeiten, Angebote, Druck, Versand in Algerien und ins Ausland: Antworten auf die häufigsten Fragen.' },
  },
  legal: {
    fr: { title: 'Mentions légales — INKOVA Communication', description: 'Mentions légales du site INKOVA Communication, agence de communication et d’impression à Khraïcia, Alger (Algérie).' },
    en: { title: 'Legal notice — INKOVA Communication', description: 'Legal notice for the website of INKOVA Communication, advertising and printing agency in Khraïcia, Algiers (Algeria).' },
    ar: { title: 'الإشعار القانوني — INKOVA Communication', description: 'الإشعار القانوني لموقع INKOVA Communication، وكالة اتصال وطباعة في الخرايسية، الجزائر العاصمة.' },
    de: { title: 'Impressum — INKOVA Communication', description: 'Impressum der Website von INKOVA Communication, Werbe- und Druckagentur in Khraïcia, Algier (Algerien).' },
  },
  blog: {
    fr: { title: 'Blog — Conseils impression, stands et communication | INKOVA', description: 'Guides pratiques sur l’impression grand format, le marquage textile, les stands de salon, la PLV et la préparation des fichiers, par INKOVA Communication.' },
    en: { title: 'Blog — Printing, booth and communication tips | INKOVA', description: 'Practical guides to large-format printing, textile branding, trade-show booths, point-of-sale displays and print-file preparation, by INKOVA Communication.' },
    ar: { title: 'المدونة — نصائح الطباعة والأجنحة والاتصال | INKOVA', description: 'أدلة عملية حول الطباعة كبيرة الحجم، تخصيص المنسوجات، أجنحة المعارض، وسائل العرض في نقاط البيع وتحضير ملفات الطباعة، من INKOVA Communication.' },
    de: { title: 'Blog — Tipps zu Druck, Messeständen und Kommunikation | INKOVA', description: 'Praktische Leitfäden zu Großformatdruck, Textilveredelung, Messeständen, POS-Displays und Druckdatenvorbereitung, von INKOVA Communication.' },
  },
  privacy: {
    fr: { title: 'Politique de confidentialité — INKOVA Communication', description: 'Comment INKOVA Communication traite les données transmises via ce site.' },
    en: { title: 'Privacy policy — INKOVA Communication', description: 'How INKOVA Communication handles the data sent through this website.' },
    ar: { title: 'سياسة الخصوصية — INKOVA Communication', description: 'كيف تتعامل INKOVA Communication مع البيانات المرسلة عبر هذا الموقع.' },
    de: { title: 'Datenschutzerklärung — INKOVA Communication', description: 'Wie INKOVA Communication die über diese Website übermittelten Daten verarbeitet.' },
  },
};

const CITY: L<string> = { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة', de: 'Algier' };

/** Brand suffix only when the title stays short enough for search results. */
const brand = (t: string) => (t.length + 9 <= 65 ? `${t} | INKOVA` : t);
const short = (t: string, n = 158) => (t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '') + '…');

export function metaFor(key: PageKey, lang: Lang, param?: string): Meta {
  if (key === 'service' && param) {
    const sv = serviceByKey(param)!;
    return { title: `${sv.title[lang]} — ${CITY[lang]} | INKOVA`, description: short(sv.lead[lang]) };
  }
  if (key === 'case' && param) {
    const w = workBySlug(param)!;
    return { title: brand(w.title[lang]), description: short(w.scope[lang].length < 70 ? `${w.scope[lang]} — ${w.client}, ${w.place[lang]}, ${w.year}. INKOVA Communication.` : w.scope[lang]) };
  }
  if (key === 'post' && param) {
    const p = postBySlug(param, lang)!;
    return { title: brand(p.title), description: p.description };
  }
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
  og?: string;
}

const ORG_ID = `${SITE_URL}/#organization`;

function organization(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: BRAND,
    alternateName: ['INKOVA', 'إنكوفا', '1208 INKOVA'],
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og/inkova-${lang}.png`,
    slogan: lang === 'ar' ? 'عِش رؤيتك' : 'Live your vision',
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
    geo: { '@type': 'GeoCoordinates', latitude: 36.6630265, longitude: 2.9873287 },
    hasMap: CONTACT_MAP_URL,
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

function faqLd(items: { q: Record<Lang, string>; a: Record<Lang, string> }[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })),
  };
}

export function buildHead(key: PageKey, lang: Lang, param?: string): HeadData {
  const meta = metaFor(key, lang, param);
  const canonical = `${SITE_URL}${pathFor(key, lang, param)}`;
  const alternates = [
    ...langsFor(key).map((l) => ({ hreflang: l, href: `${SITE_URL}${pathFor(key, l, param)}` })),
    { hreflang: 'x-default', href: `${SITE_URL}${pathFor(key, 'fr', param)}` },
  ];
  const jsonLd: object[] = [organization(lang)];
  const niche = NICHE_DATA.find((n) => n.key === key);
  if (niche) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: niche.name[lang],
      ...(termsFor(niche.key, lang).length ? { alternateName: termsFor(niche.key, lang) } : {}),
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
  let og: string | undefined;
  if (key === 'service' && param) {
    const sv = serviceByKey(param)!;
    const parent = NICHE_DATA.find((n) => n.key === sv.niche)!;
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: sv.title[lang],
      alternateName: termsFor(sv.key, lang),
      description: sv.lead[lang],
      serviceType: sv.title[lang],
      provider: { '@id': ORG_ID },
      areaServed: [{ '@type': 'Country', name: 'Algeria' }, 'International'],
      url: canonical,
    });
    jsonLd.push(faqLd(sv.faq, lang));
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'INKOVA', item: `${SITE_URL}${pathFor('home', lang)}` },
        { '@type': 'ListItem', position: 2, name: parent.name[lang], item: `${SITE_URL}${pathFor(parent.key, lang)}` },
        { '@type': 'ListItem', position: 3, name: sv.title[lang], item: canonical },
      ],
    });
    if (sv.hero && sv.hero.kind === 'img') og = `${SITE_URL}${mediaUrl(sv.hero.slug, sv.hero.src)}`;
  } else if (key === 'case' && param) {
    const w = workBySlug(param)!;
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: w.title[lang],
      description: w.scope[lang],
      creator: { '@id': ORG_ID },
      dateCreated: w.year,
      locationCreated: w.place[lang],
      url: canonical,
      ...(w.cover && w.coverKind !== 'video' ? { image: `${SITE_URL}${mediaUrl(w.slug, w.cover)}` } : {}),
    });
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'INKOVA', item: `${SITE_URL}${pathFor('home', lang)}` },
        { '@type': 'ListItem', position: 2, name: metaFor('work', lang).title.split(' — ')[0], item: `${SITE_URL}${pathFor('work', lang)}` },
        { '@type': 'ListItem', position: 3, name: w.client, item: canonical },
      ],
    });
    if (w.cover && w.coverKind !== 'video') og = `${SITE_URL}${mediaUrl(w.slug, w.cover)}`;
  } else if (key === 'post' && param) {
    const p = postBySlug(param, lang)!;
    const img = `${SITE_URL}${mediaUrl(p.cover.slug, p.cover.src)}`;
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.date,
      inLanguage: lang,
      image: img,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: canonical,
    });
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'INKOVA', item: `${SITE_URL}${pathFor('home', lang)}` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${pathFor('blog', lang)}` },
        { '@type': 'ListItem', position: 3, name: p.title, item: canonical },
      ],
    });
    og = img;
  } else if (key !== 'home') {
    jsonLd.push(breadcrumb(key, lang, meta.title.split(' — ')[0].split(' | ')[0]));
  }
  if (key === 'faq') jsonLd.push(faqLd(FAQ, lang));
  return { lang, dir: lang === 'ar' ? 'rtl' : 'ltr', title: meta.title, description: meta.description, canonical, alternates, jsonLd, og };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Serialised <head> tags for the static HTML files. */
export function headToHtml(h: HeadData): string {
  const og = h.og ?? `${SITE_URL}/og/inkova-${h.lang}.png`;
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
    ...(h.og ? [] : [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]),
    `<meta property="og:locale" content="${OG_LOCALE[h.lang]}" />`,
    ...h.alternates.filter((a) => a.hreflang !== 'x-default' && a.hreflang !== h.lang).map((a) => `<meta property="og:locale:alternate" content="${OG_LOCALE[a.hreflang as Lang]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    ...h.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}

export { NICHE_KEYS, SERVICES, PUBLIC_WORK };
