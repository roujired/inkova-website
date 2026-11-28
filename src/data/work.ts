import type { Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

/**
 * Réalisations — decisions doc §14. Accuracy rule: each entry states ONLY
 * what Inkova actually did. `hidden` projects (AVIARIB, client undecided)
 * are never listed, linked, or put in the sitemap.
 * Full case-study pages + galleries arrive in P4.
 */
type L = Record<Lang, string>;

export interface WorkItem {
  slug: string;
  client: string;
  year: string;
  place: L;
  title: L;
  scope: L;
  niches: NicheKey[];
  hidden?: boolean;
}

export const WORK: WorkItem[] = [
  {
    slug: 'yupa-jugendsession-schwyz',
    client: 'YUPA · Jugendparlament Kanton Schwyz',
    year: '2026',
    place: { fr: 'Schwyz, Suisse', en: 'Schwyz, Switzerland', ar: 'شفيتس، سويسرا', de: 'Schwyz, Schweiz' },
    title: {
      fr: 'Jugendsession 2026 : conçu et imprimé en Algérie, installé en Suisse',
      en: 'Jugendsession 2026: designed and printed in Algeria, installed in Switzerland',
      ar: 'Jugendsession 2026: صُمّم وطُبع في الجزائر ورُكّب في سويسرا',
      de: 'Jugendsession 2026: in Algerien gestaltet und gedruckt, in der Schweiz installiert',
    },
    scope: {
      fr: 'Design et impression du photowall, des chevalets « Reserved » et des programmes, expédiés en Suisse.',
      en: 'Design and printing of the photo wall, “Reserved” table cards and programmes, shipped to Switzerland.',
      ar: 'تصميم وطباعة جدار الصور وبطاقات الطاولات «Reserved» والبرامج، مع الشحن إلى سويسرا.',
      de: 'Gestaltung und Druck der Fotowand, der „Reserved“-Tischkarten und der Programme, versandt in die Schweiz.',
    },
    niches: ['print', 'design', 'events'],
  },
  {
    slug: 'astoria-ecsel-expo-2026',
    client: 'Astoria',
    year: '2026',
    place: { fr: 'ECSEL EXPO, Alger', en: 'ECSEL EXPO, Algiers', ar: 'معرض ECSEL EXPO، الجزائر العاصمة', de: 'ECSEL EXPO, Algier' },
    title: {
      fr: 'Un stand habillé en moins de 12 heures',
      en: 'A stand dressed in under 12 hours',
      ar: 'جناح جُهّز في أقل من 12 ساعة',
      de: 'Ein Messestand in unter 12 Stunden gestaltet',
    },
    scope: {
      fr: 'Impression et pose : habillage des murs blancs du stand et supports imprimés (roll-up, flyers, cartes).',
      en: 'Printing and installation: dressing the stand’s white walls, plus printed materials (roll-up, flyers, cards).',
      ar: 'طباعة وتركيب: تكسية الجدران البيضاء للجناح والمطبوعات (رول أب، مطويات، بطاقات).',
      de: 'Druck und Montage: Gestaltung der weißen Standwände sowie Drucksachen (Roll-up, Flyer, Karten).',
    },
    niches: ['events', 'print'],
  },
  {
    slug: 'les-cahiers-du-praticien-campus-diabete',
    client: 'SDB Communication · Campus Diabète',
    year: '2026',
    place: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة', de: 'Algier' },
    title: {
      fr: 'Les Cahiers du Praticien n°07 : 96 pages mises en page',
      en: 'Les Cahiers du Praticien no. 07: 96 pages laid out',
      ar: 'Les Cahiers du Praticien العدد 07: إخراج 96 صفحة',
      de: 'Les Cahiers du Praticien Nr. 07: 96 Seiten gesetzt',
    },
    scope: {
      fr: 'Conception éditoriale du magazine médical, présentation, attestations, dossard et banderole FR/AR de la course. Planification.',
      en: 'Editorial design of the medical magazine, presentation deck, certificates, race bib and FR/AR banner. Planning.',
      ar: 'التصميم التحريري للمجلة الطبية، العرض التقديمي، الشهادات، رقم السباق واللافتة بالفرنسية والعربية. التخطيط.',
      de: 'Editorial Design des Medizinmagazins, Präsentation, Urkunden, Startnummer und FR/AR-Banner. Planung.',
    },
    niches: ['design', 'strategy'],
  },
  {
    slug: 'festival-du-zaccar',
    client: 'A.SMA.RESP · SDB Communication',
    year: '2026',
    place: { fr: 'Djelfa', en: 'Djelfa', ar: 'الجلفة', de: 'Djelfa' },
    title: {
      fr: 'Festival du Zaccar : identité, contenus et co-organisation',
      en: 'Festival du Zaccar: identity, content and co-organisation',
      ar: 'مهرجان زكار: الهوية والمحتوى والمشاركة في التنظيم',
      de: 'Festival du Zaccar: Identität, Inhalte und Mitorganisation',
    },
    scope: {
      fr: 'Système graphique, affiches FR/AR, carrousels en trois langues, voix off motion design, planification et co-organisation.',
      en: 'Graphic system, FR/AR posters, carousels in three languages, motion-design voice-over, planning and co-organisation.',
      ar: 'نظام بصري، ملصقات بالفرنسية والعربية، منشورات بثلاث لغات، تعليق صوتي للموشن ديزاين، تخطيط ومشاركة في التنظيم.',
      de: 'Grafiksystem, FR/AR-Plakate, Karussells in drei Sprachen, Motion-Design-Voice-over, Planung und Mitorganisation.',
    },
    niches: ['content', 'design', 'events'],
  },
  {
    slug: 'el-kantara-marathon',
    client: 'A.SMA.RESP',
    year: '2026',
    place: { fr: 'El Kantara', en: 'El Kantara', ar: 'القنطرة', de: 'El Kantara' },
    title: {
      fr: 'El Kantara Marathon : visuels, vidéo et planification',
      en: 'El Kantara Marathon: visuals, video and planning',
      ar: 'ماراثون القنطرة: مرئيات وفيديو وتخطيط',
      de: 'El Kantara Marathon: Visuals, Video und Planung',
    },
    scope: {
      fr: 'Conception des visuels, vidéographie et planification de l’événement.',
      en: 'Visual design, videography and event planning.',
      ar: 'تصميم المرئيات والتصوير بالفيديو وتخطيط الفعالية.',
      de: 'Gestaltung der Visuals, Videografie und Eventplanung.',
    },
    niches: ['content', 'events'],
  },
  {
    slug: 'amk-onglerie',
    client: 'AMK Onglerie',
    year: '2026',
    place: { fr: 'Tiaret', en: 'Tiaret', ar: 'تيارت', de: 'Tiaret' },
    title: {
      fr: 'AMK Onglerie : une marque créée de A à Z',
      en: 'AMK Onglerie: a brand built from A to Z',
      ar: 'AMK Onglerie: علامة بُنيت من الألف إلى الياء',
      de: 'AMK Onglerie: eine Marke von A bis Z',
    },
    scope: {
      fr: 'Logo et mascotte, charte de 27 pages, coffret press-on, cartes, stickers, templates Instagram, impression et site vitrine.',
      en: 'Logo and mascot, 27-page brand guidelines, press-on box, cards, stickers, Instagram templates, printing and showcase website.',
      ar: 'الشعار والتميمة، دليل هوية من 27 صفحة، علبة الأظافر، البطاقات، الملصقات، قوالب إنستغرام، الطباعة والموقع.',
      de: 'Logo und Maskottchen, 27-seitiger Styleguide, Press-on-Box, Karten, Sticker, Instagram-Templates, Druck und Website.',
    },
    niches: ['design', 'print', 'web'],
  },
  {
    slug: 'career-pro-kit',
    client: 'Career Pro Kit',
    year: '2026',
    place: { fr: 'International', en: 'International', ar: 'دولي', de: 'International' },
    title: {
      fr: 'Career Pro Kit : logo, stratégie de contenu et direction artistique',
      en: 'Career Pro Kit: logo, content strategy and art direction',
      ar: 'Career Pro Kit: الشعار واستراتيجية المحتوى والإدارة الفنية',
      de: 'Career Pro Kit: Logo, Content-Strategie und Art Direction',
    },
    scope: {
      fr: 'Création du logo, guide de style, calendrier éditorial TikTok · Instagram · Facebook et publications trilingues.',
      en: 'Logo design, style guide, TikTok · Instagram · Facebook content calendar and trilingual posts.',
      ar: 'تصميم الشعار، دليل الأسلوب، تقويم المحتوى لتيك توك وإنستغرام وفيسبوك ومنشورات بثلاث لغات.',
      de: 'Logo, Styleguide, Redaktionsplan für TikTok · Instagram · Facebook und dreisprachige Posts.',
    },
    niches: ['digital', 'content', 'design'],
  },
  {
    slug: 'dtf-gilets-crds-daguiani',
    client: 'CRDS · DAGUIANI',
    year: '2026',
    place: { fr: 'Algérie', en: 'Algeria', ar: 'الجزائر', de: 'Algerien' },
    title: {
      fr: 'Gilets haute visibilité marqués en DTF',
      en: 'Hi-vis vests marked with DTF',
      ar: 'سترات عالية الوضوح مطبوعة بتقنية DTF',
      de: 'Warnwesten mit DTF-Veredelung',
    },
    scope: {
      fr: 'Transfert DTF et pressage à chaud des logos dos et poitrine.',
      en: 'DTF transfer and heat-pressing of back and chest logos.',
      ar: 'نقل DTF وكبس حراري لشعارات الظهر والصدر.',
      de: 'DTF-Transfer und Heißpressen der Rücken- und Brustlogos.',
    },
    niches: ['print'],
  },
  {
    slug: 'salvino-beauty-365',
    client: 'Salvino Beauty',
    year: '2026',
    place: { fr: 'Algérie', en: 'Algeria', ar: 'الجزائر', de: 'Algerien' },
    title: {
      fr: 'Packaging parfum « 365 » : de l’épreuve au pliage',
      en: '“365” perfume packaging: from proof to fold',
      ar: 'تغليف عطر «365»: من التجربة إلى الطي',
      de: 'Parfümverpackung „365“: vom Proof bis zur Faltung',
    },
    scope: {
      fr: 'Production uniquement : ajustements prépresse du fichier client, impression, découpe au plotter et pliage.',
      en: 'Production only: pre-press adjustments to the client’s file, printing, plotter die-cutting and folding.',
      ar: 'إنتاج فقط: تعديلات ما قبل الطباعة على ملف العميل، الطباعة، القص بالبلوتر والطي.',
      de: 'Nur Produktion: Druckvorstufe der Kundendatei, Druck, Plotter-Stanzung und Faltung.',
    },
    niches: ['print'],
  },
  {
    slug: 'bosco-led-wall',
    client: 'Bosco',
    year: '2026',
    place: { fr: 'Algérie', en: 'Algeria', ar: 'الجزائر', de: 'Algerien' },
    title: {
      fr: 'Bosco : animation du mur LED',
      en: 'Bosco: LED wall animation',
      ar: 'Bosco: تحريك الشاشة الجدارية LED',
      de: 'Bosco: Animation der LED-Wand',
    },
    scope: {
      fr: 'Contenus animés pour le mur LED du lieu, dont l’animation du logo du client.',
      en: 'Animated content for the venue’s LED wall, including an animation of the client’s logo.',
      ar: 'محتوى متحرك لشاشة LED الجدارية في المكان، بما في ذلك تحريك شعار العميل.',
      de: 'Animierte Inhalte für die LED-Wand des Lokals, inklusive Animation des Kundenlogos.',
    },
    niches: ['content'],
  },
  {
    slug: 'formatech-expo-interviews',
    client: 'Algerian Holistic Center · CESI Algérie · Condor Academy',
    year: '2026',
    place: { fr: 'FormaTech Expo', en: 'FormaTech Expo', ar: 'معرض FormaTech', de: 'FormaTech Expo' },
    title: {
      fr: 'FormaTech Expo : interviews vidéo',
      en: 'FormaTech Expo: video interviews',
      ar: 'معرض FormaTech: مقابلات مصورة',
      de: 'FormaTech Expo: Video-Interviews',
    },
    scope: {
      fr: 'Réalisation d’interviews vidéo d’exposants.',
      en: 'Video interviews with exhibitors.',
      ar: 'إنجاز مقابلات مصورة مع العارضين.',
      de: 'Video-Interviews mit Ausstellern.',
    },
    niches: ['content'],
  },
  {
    slug: 'aviarib-rebranding',
    client: 'AVIARIB',
    year: '2026',
    place: { fr: 'Bouira', en: 'Bouira', ar: 'البويرة', de: 'Bouira' },
    title: { fr: 'AVIARIB', en: 'AVIARIB', ar: 'AVIARIB', de: 'AVIARIB' },
    scope: { fr: '', en: '', ar: '', de: '' },
    niches: ['design', 'strategy'],
    hidden: true,
  },
];

export const PUBLIC_WORK = WORK.filter((w) => !w.hidden);
