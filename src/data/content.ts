import { NICHE_DATA } from './niches';
import { useLang, type Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

/**
 * INKOVA Communication — contenu du site.
 * Source de vérité pour les 7 pôles et leurs services.
 * Le client peut compléter la liste (49 services au total) sans toucher au layout :
 * il suffit d'ajouter des entrées dans les tableaux `services`.
 */

export type { Accent } from './niches';
import type { Accent } from './niches';

export interface Service {
  title: string;
  desc?: string;
}

export interface Niche {
  id: string;            // anchor id
  index: string;         // "01"…"07"
  name: string;          // FR display name
  tagline: string;       // short punchy line
  intro?: string;        // real Inkova copy
  accent: Accent;
  dark: boolean;         // black or white chapter
  art: 'strategy' | 'design' | 'content' | 'digital' | 'web' | 'print' | 'events' | 'fitout' | 'security';
  services: Service[];
  techniques?: Service[]; // niche 6 — horizontal-scroll technique sub-cards
  expectedTotal?: number; // catalog target (layout stays flexible)
}

/** Localised view of the 9 areas, in the validated order (print first). */
export function getNiches(lang: Lang): (Niche & { key: NicheKey; short: string })[] {
  return NICHE_DATA.map((n) => ({
    key: n.key,
    id: n.anchor,
    index: n.index,
    name: n.name[lang],
    short: n.short[lang],
    tagline: n.tagline[lang],
    intro: n.intro[lang],
    accent: n.accent,
    dark: n.dark,
    art: n.art,
    services: n.services.map((s) => ({ title: s.title[lang], desc: s.desc[lang] })),
    techniques: n.techniques?.map((s) => ({ title: s.title[lang], desc: s.desc[lang] })),
  }));
}

export function useNiches() {
  return getNiches(useLang().lang);
}

export const MANIFESTO: Record<Lang, string> = {
  fr: 'Agence de publicité active sur le marché algérien, notre agence s’engage à élaborer les meilleures stratégies pour ses clients, le tout avec une bonne dose de fun. Nous travaillons dans tous les domaines de la communication et du marketing, afin d’offrir des expériences uniques et impactantes.',
  en: 'An advertising agency active in the Algerian market, we are committed to building the best strategies for our clients — all with a good dose of fun. We work across every field of communication and marketing to deliver unique, impactful experiences.',
  ar: 'وكالة إعلانية نشطة في السوق الجزائرية، نلتزم بوضع أفضل الاستراتيجيات لعملائنا، وكل ذلك بجرعة جيدة من المرح. نعمل في جميع مجالات الاتصال والتسويق لنقدم تجارب فريدة ومؤثرة.',
  de: 'Als Werbeagentur auf dem algerischen Markt entwickeln wir die besten Strategien für unsere Kunden – mit einer guten Portion Spaß. Wir arbeiten in allen Bereichen der Kommunikation und des Marketings, um einzigartige, wirkungsvolle Erlebnisse zu schaffen.',
};

type Step = { n: string; title: string; desc: string };
export const PROCESS_STEPS: Record<Lang, Step[]> = {
  fr: [
    { n: '01', title: 'Écoute & stratégie', desc: 'Nous partons de vos objectifs, de votre marché et de votre audience pour poser les bonnes fondations.' },
    { n: '02', title: 'Création', desc: 'Concepts, identités, contenus : nous donnons forme à la stratégie.' },
    { n: '03', title: 'Production', desc: 'Print, digital, fabrication multi-matériaux : nous pilotons la production avec un réseau de partenaires sélectionnés, et contrôlons la qualité à chaque étape.' },
    { n: '04', title: 'Installation & suivi', desc: 'Pose, habillage, lancement : nous restons à vos côtés jusqu’au résultat final.' },
  ],
  en: [
    { n: '01', title: 'Listening & strategy', desc: 'We start from your goals, your market and your audience to lay the right foundations.' },
    { n: '02', title: 'Creation', desc: 'Concepts, identities, content: we give the strategy its shape.' },
    { n: '03', title: 'Production', desc: 'Print, digital, multi-material fabrication: we run production with a network of selected partners and check quality at every step.' },
    { n: '04', title: 'Installation & follow-up', desc: 'Installation, wrapping, launch: we stay with you until the final result.' },
  ],
  ar: [
    { n: '01', title: 'الإصغاء والاستراتيجية', desc: 'ننطلق من أهدافك وسوقك وجمهورك لنضع الأسس الصحيحة.' },
    { n: '02', title: 'الإبداع', desc: 'مفاهيم، هويات، محتوى: نمنح الاستراتيجية شكلها.' },
    { n: '03', title: 'الإنتاج', desc: 'طباعة، رقمي، تصنيع متعدد المواد: ندير الإنتاج مع شبكة من الشركاء المختارين ونراقب الجودة في كل مرحلة.' },
    { n: '04', title: 'التركيب والمتابعة', desc: 'تركيب، تغليف، إطلاق: نبقى إلى جانبك حتى النتيجة النهائية.' },
  ],
  de: [
    { n: '01', title: 'Zuhören & Strategie', desc: 'Wir starten bei Ihren Zielen, Ihrem Markt und Ihrer Zielgruppe, um das richtige Fundament zu legen.' },
    { n: '02', title: 'Kreation', desc: 'Konzepte, Identitäten, Inhalte: Wir geben der Strategie ihre Form.' },
    { n: '03', title: 'Produktion', desc: 'Druck, Digital, Multi-Material-Fertigung: Wir steuern die Produktion mit einem Netzwerk ausgewählter Partner und prüfen die Qualität in jedem Schritt.' },
    { n: '04', title: 'Montage & Betreuung', desc: 'Montage, Gestaltung, Launch: Wir begleiten Sie bis zum Endergebnis.' },
  ],
};

export const CONTACT_EMAIL = 'inkovacommunication@gmail.com';
export const CONTACT_PHONE = '06 67 96 97 58';
export const CONTACT_PHONE_TEL = '+213667969758';
export const CONTACT_ADDRESS = 'Route de Birtouta, Khraïcia 16103, Alger, Algérie';
export const CONTACT_MAP_URL = 'https://maps.app.goo.gl/MoQBfUA71YpR1Cn18';
export const INSTAGRAM_URL = 'https://www.instagram.com/inkovacommunication';
export const INSTAGRAM_HANDLE = '@inkovacommunication';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/inkovacommunication';
export const LINKEDIN_HANDLE = 'inkovacommunication';

export { ACCENT_HEX, ACCENT_ON } from './niches';

/** Brand tagline (Brand Kit v3): English everywhere except Arabic. */
export const TAGLINE: Record<'fr' | 'en' | 'ar' | 'de', [string, string]> = {
  fr: ['LIVE YOUR', 'VISION.'],
  en: ['LIVE YOUR', 'VISION.'],
  de: ['LIVE YOUR', 'VISION.'],
  ar: ['عِش', 'رؤيتك'],
};
