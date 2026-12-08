import type { Lang } from '../lib/i18n';

/**
 * How people actually search for each service (Dec 2026), from the phrasing used
 * in Algerian listings and search results (Ouedkniss, directories) and Google
 * autocomplete for Algeria (gl=dz, FR + AR, 8 Dec 2026) in French and Arabic, plus the common English / German terms. Shown on each page as
 * "Aussi appelé" and sent as `alternateName` in the Service schema and in llms-full.txt.
 * Only names of services Inkova offers: no locations, no prices.
 */
type T = Record<Lang, string[]>;

export const SEARCH_TERMS: Record<string, T> = {
  // ── service pages ──
  'grand-format': {
    fr: ['bâche publicitaire', 'banderole', 'impression bâche', 'photowall', 'habillage vitrine', 'autocollant grand format', 'one way vision', 'bâche PVC', 'bâche avec œillets'],
    ar: ['لافتات إشهارية', 'لافتات اشهارية', 'طباعة رقمية كبيرة الحجم', 'طباعة لافتات', 'جدار صور', 'تكسية الواجهات', 'ملصقات وان واي'],
    en: ['banner printing', 'vinyl banner', 'photo wall', 'window graphics', 'large-format stickers', 'one-way vision'],
    de: ['Bannerdruck', 'PVC-Banner', 'Fotowand', 'Schaufensterbeklebung', 'Großformat-Aufkleber', 'Lochfolie'],
  },
  'offset-numerique': {
    fr: ['imprimerie', 'carte de visite', 'impression flyers', 'dépliant', 'brochure', 'catalogue', 'impression offset', 'carte de visite professionnelle', 'carte de visite PVC'],
    ar: ['مطبعة', 'طباعة بطاقات الزيارة', 'طباعة مطويات', 'طباعة كتيبات', 'طباعة أوفست'],
    en: ['printing company', 'business cards', 'flyer printing', 'leaflets', 'brochures', 'catalogues'],
    de: ['Druckerei', 'Visitenkarten', 'Flyerdruck', 'Faltblätter', 'Broschüren', 'Kataloge'],
  },
  serigraphie: {
    fr: ['sérigraphie textile', 'impression sur sac', 'tote bag personnalisé', 'sac publicitaire', 'impression t-shirt'],
    ar: ['الطباعة الحريرية', 'طباعة على الأكياس', 'أكياس مطبوعة بالشعار', 'طباعة على القمصان', 'طباعة على التيشرتات', 'طباعة على الاكياس البلاستيك'],
    en: ['screen printing', 'printed tote bags', 'promotional bags', 't-shirt printing'],
    de: ['Siebdruck', 'bedruckte Stofftaschen', 'Werbetaschen', 'T-Shirt-Druck'],
  },
  dtf: {
    fr: ['flocage', 'marquage textile', 'impression DTF', 'gilet personnalisé logo', 'tenue de travail personnalisée', 't-shirt personnalisé'],
    ar: ['طباعة DTF', 'الطباعة على الملابس', 'سترات بالشعار', 'ملابس عمل مخصصة', 'قمصان مخصصة', 'طباعة على الملابس', 'طباعة على القماش'],
    en: ['DTF printing', 'textile transfers', 'custom workwear', 'logo hi-vis vests', 'custom t-shirts'],
    de: ['DTF-Druck', 'Textilveredelung', 'Arbeitskleidung mit Logo', 'Warnweste bedrucken', 'T-Shirts bedrucken'],
  },
  'dtf-uv': {
    fr: ['impression UV', 'impression DTF UV', 'objets personnalisés', 'stylo personnalisé', 'clé USB logo', 'autocollant UV DTF', 'impression sur objet'],
    ar: ['طباعة UV', 'أقلام بالشعار', 'هدايا مخصصة', 'مفاتيح USB بالشعار', 'الطباعة على الأغراض'],
    en: ['UV printing', 'branded pens', 'custom USB keys', 'UV DTF stickers', 'printing on objects'],
    de: ['UV-Druck', 'Kugelschreiber mit Logo', 'USB-Sticks mit Logo', 'UV-DTF-Aufkleber', 'Gegenstände bedrucken'],
  },
  'affichage-exterieur': {
    fr: ['panneau publicitaire', 'affichage publicitaire', 'écran publicitaire', 'publicité extérieure', 'affichage autoroute', 'plaque publicitaire', 'affiche publicitaire'],
    ar: ['لوحات إشهارية', 'شاشات إشهارية', 'الإشهار الخارجي', 'لوحات الطرق السريعة'],
    en: ['billboards', 'outdoor advertising', 'advertising screens', 'highway billboards'],
    de: ['Werbetafeln', 'Außenwerbung', 'Werbebildschirme', 'Plakatwerbung'],
  },
  stands: {
    fr: ['stand salon', 'stand d’exposition', 'habillage stand', 'stand foire', 'stand parapluie'],
    ar: ['أجنحة المعارض', 'تهيئة جناح معرض', 'تصميم جناح', 'جناح صالون'],
    en: ['exhibition stand', 'trade show booth', 'booth design', 'booth graphics'],
    de: ['Messestand', 'Messebau', 'Standgestaltung', 'Messegrafik'],
  },
  plv: {
    fr: ['roll up', 'banner roll up', 'kakemono', 'kakemono publicitaire', 'X banner', 'présentoir', 'totem publicitaire', 'comptoir publicitaire', 'chevalet'],
    ar: ['رول أب', 'كاكيمونو', 'وسائل العرض', 'طاولة إشهارية', 'حامل إشهاري'],
    en: ['roll-up banner', 'pull-up banner', 'X-banner', 'display stand', 'promo counter', 'totem'],
    de: ['Roll-up', 'X-Banner', 'Werbeaufsteller', 'Promotiontheke', 'Kundenstopper'],
  },
  signaletique: {
    fr: ['signalétique', 'plaque signalétique', 'panneau de direction', 'plaque plexi', 'signalétique bureau'],
    ar: ['اللافتات التوجيهية', 'لوحات إرشادية', 'لوحات بليكسي', 'لافتات المكاتب'],
    en: ['signage', 'wayfinding', 'acrylic plaques', 'office signs', 'directional signs'],
    de: ['Beschilderung', 'Leitsystem', 'Acrylschilder', 'Büroschilder', 'Wegweiser'],
  },
  'branding-espaces': {
    fr: ['vitrophanie', 'habillage de locaux', 'stickers muraux', 'décoration aux couleurs de la marque', 'habillage façade'],
    ar: ['ملصقات الزجاج', 'تكسية المحلات', 'ملصقات جدارية', 'ديكور بهوية العلامة'],
    en: ['office branding', 'window graphics', 'wall graphics', 'branded interiors'],
    de: ['Raumbranding', 'Glasdekor', 'Wandgestaltung', 'Fassadengestaltung'],
  },
  goodies: {
    fr: ['objets publicitaires', 'cadeaux d’entreprise', 'goodies personnalisés', 'cadeaux personnalisés logo', 'coffret cadeau entreprise'],
    ar: ['هدايا الشركات', 'أغراض إشهارية', 'هدايا مخصصة بالشعار', 'علب هدايا'],
    en: ['promotional products', 'corporate gifts', 'branded merchandise', 'gift boxes'],
    de: ['Werbeartikel', 'Firmengeschenke', 'Give-aways', 'Geschenkboxen'],
  },
  'organisation-evenements': {
    fr: ['agence événementielle', 'organisation d’événements', 'organisation séminaire', 'soirée de gala', 'course caritative'],
    ar: ['تنظيم الفعاليات', 'وكالة تنظيم التظاهرات', 'تنظيم الملتقيات', 'تنظيم الحفلات'],
    en: ['event agency', 'event planning', 'conference organisation', 'gala dinners', 'charity runs'],
    de: ['Eventagentur', 'Veranstaltungsorganisation', 'Konferenzorganisation', 'Galaabend'],
  },
  'identite-visuelle': {
    fr: ['création logo', 'charte graphique', 'identité visuelle', 'logo entreprise', 'rebranding'],
    ar: ['تصميم شعار', 'هوية بصرية', 'دليل الهوية البصرية', 'شعار شركة'],
    en: ['logo design', 'brand identity', 'brand guidelines', 'rebranding'],
    de: ['Logodesign', 'Corporate Design', 'Markenhandbuch', 'Rebranding'],
  },
  'conception-graphique': {
    fr: ['infographiste', 'conception affiche', 'création flyer', 'mise en page magazine', 'design graphique'],
    ar: ['تصميم جرافيك', 'تصميم ملصقات', 'تصميم مطويات', 'إخراج المجلات'],
    en: ['graphic design', 'poster design', 'flyer design', 'magazine layout'],
    de: ['Grafikdesign', 'Plakatgestaltung', 'Flyergestaltung', 'Magazinlayout'],
  },
  'social-media': {
    fr: ['community manager', 'gestion réseaux sociaux', 'publications Instagram', 'stratégie de contenu'],
    ar: ['إدارة صفحات التواصل الاجتماعي', 'مدير مجتمع', 'منشورات إنستغرام', 'استراتيجية المحتوى'],
    en: ['social media management', 'community manager', 'Instagram content', 'content strategy'],
    de: ['Social-Media-Betreuung', 'Community Management', 'Instagram-Inhalte', 'Content-Strategie'],
  },
  'sites-web': {
    fr: ['création site web', 'site vitrine', 'site internet entreprise', 'refonte site web'],
    ar: ['تصميم مواقع الويب', 'إنشاء موقع إلكتروني', 'موقع شركة', 'تطوير المواقع'],
    en: ['website design', 'business website', 'showcase website', 'website redesign'],
    de: ['Webdesign', 'Firmenwebsite', 'Website-Relaunch'],
  },
  'production-video': {
    fr: ['vidéo publicitaire', 'tournage vidéo', 'montage vidéo', 'vidéo d’événement', 'interviews vidéo'],
    ar: ['إنتاج فيديو إشهاري', 'تصوير فيديو', 'مونتاج', 'تصوير الفعاليات'],
    en: ['promo video', 'video shooting', 'video editing', 'event video', 'video interviews'],
    de: ['Werbevideo', 'Videodreh', 'Videoschnitt', 'Eventvideo'],
  },
  'motion-design': {
    fr: ['motion design', 'animation logo', 'vidéo animée', 'contenu écran LED'],
    ar: ['موشن ديزاين', 'تحريك الشعار', 'فيديو متحرك', 'محتوى شاشات LED'],
    en: ['motion graphics', 'logo animation', 'animated video', 'LED screen content'],
    de: ['Motion Design', 'Logo-Animation', 'Animationsvideo', 'LED-Wand-Inhalte'],
  },
  // ── areas without service pages yet ──
  fitout: {
    fr: ['aménagement de bureaux', 'agencement magasin', 'aménagement showroom', 'décoration intérieure professionnelle', 'façade magasin'],
    ar: ['تهيئة المكاتب', 'تهيئة المحلات', 'ديكور داخلي للمحلات', 'تهيئة صالات العرض', 'واجهات المحلات'],
    en: ['office fit-out', 'shop fit-out', 'showroom design', 'commercial interiors', 'shopfronts'],
    de: ['Büroausbau', 'Ladenbau', 'Showroomgestaltung', 'Gewerbeinnenausbau', 'Ladenfassaden'],
  },
  security: {
    fr: ['installation caméra de surveillance', 'vidéosurveillance entreprise', 'caméra IP', 'CCTV', 'panneau vidéosurveillance', 'pack caméra de surveillance', 'caméra de surveillance extérieure'],
    ar: ['تركيب كاميرات المراقبة', 'كاميرات المراقبة للشركات', 'كاميرات IP', 'لافتة المراقبة بالفيديو', 'كاميرات المراقبة للمحلات التجارية'],
    en: ['CCTV installation', 'security cameras', 'business video surveillance', 'IP cameras', 'CCTV signs'],
    de: ['Videoüberwachung', 'Kamerainstallation', 'Überwachungskameras', 'IP-Kameras', 'Hinweisschild Videoüberwachung'],
  },
};

export const AKA_LABEL: Record<Lang, string> = {
  fr: 'Aussi appelé',
  en: 'Also known as',
  ar: 'يُعرف أيضًا بـ',
  de: 'Auch bekannt als',
};

export const termsFor = (key: string, lang: Lang): string[] => SEARCH_TERMS[key]?.[lang] ?? [];
