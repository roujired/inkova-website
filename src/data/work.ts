import type { Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';
import type { ServiceKey } from './services';

/**
 * Réalisations — decisions doc §14.
 * ACCURACY RULE: every line states ONLY what Inkova actually did.
 * `hidden` projects (AVIARIB: client hasn't chosen) are never listed, linked or in the sitemap.
 */
type L = Record<Lang, string>;

export interface Media {
  src: string;
  kind: 'img' | 'video';
  alt: L;
  wide?: boolean;
}

export interface WorkItem {
  slug: string;
  client: string;
  year: string;
  place: L;
  title: L;
  scope: L;
  fact: L;
  body: [L, L];
  deliverables: L[];
  niches: NicheKey[];
  services: ServiceKey[];
  cover?: string;
  coverKind?: 'img' | 'video';
  tone: string;
  media: Media[];
  hidden?: boolean;
  featured?: boolean;
}

const l = (fr: string, en: string, ar: string, de: string): L => ({ fr, en, ar, de });

export const WORK: WorkItem[] = [
  {
    slug: 'yupa-jugendsession-schwyz',
    client: 'YUPA · Jugendparlament Kanton Schwyz',
    year: '2026',
    place: l('Schwyz, Suisse', 'Schwyz, Switzerland', 'شفيتس، سويسرا', 'Schwyz, Schweiz'),
    title: l(
      'Jugendsession 2026 : conçu et imprimé en Algérie, installé en Suisse',
      'Jugendsession 2026: designed and printed in Algeria, installed in Switzerland',
      'Jugendsession 2026: صُمّم وطُبع في الجزائر ورُكّب في سويسرا',
      'Jugendsession 2026: in Algerien gestaltet und gedruckt, in der Schweiz installiert',
    ),
    scope: l(
      'Design et impression du photowall, des chevalets « Reserved » et des programmes, expédiés en Suisse.',
      'Design and printing of the photo wall, “Reserved” table cards and programmes, shipped to Switzerland.',
      'تصميم وطباعة جدار الصور وبطاقات الطاولات «Reserved» والبرامج، مع الشحن إلى سويسرا.',
      'Gestaltung und Druck der Fotowand, der „Reserved“-Tischkarten und der Programme, versandt in die Schweiz.',
    ),
    fact: l(
      'YUPA : photowall et supports imprimés à Alger, expédiés pour une session au Rathaus de Schwyz.',
      'YUPA: photo wall and printed materials made in Algiers, shipped for a session in Schwyz town hall.',
      'YUPA: جدار صور ومطبوعات أُنجزت في الجزائر وشُحنت لجلسة في دار بلدية شفيتس.',
      'YUPA: Fotowand und Drucksachen aus Algier, versandt für eine Session im Rathaus Schwyz.',
    ),
    body: [
      l(
        'Le 31 octobre 2026, 100 jeunes de 14 à 35 ans ont pris place dans la salle du Grand Conseil de Schwyz pour la Jugendsession. YUPA avait besoin d’un photowall et de supports à la hauteur de ce lieu historique.',
        'On 31 October 2026, 100 young people aged 14 to 35 took the seats of the Schwyz cantonal parliament for the Jugendsession. YUPA needed a photo wall and printed materials worthy of this historic venue.',
        'في 31 أكتوبر 2026، جلس 100 شاب تتراوح أعمارهم بين 14 و35 عامًا في قاعة البرلمان الكانتوني بشفيتس ضمن Jugendsession. احتاجت YUPA إلى جدار صور ومطبوعات تليق بهذا المكان التاريخي.',
        'Am 31. Oktober 2026 nahmen 100 junge Menschen zwischen 14 und 35 Jahren im Kantonsratssaal Schwyz Platz. YUPA brauchte eine Fotowand und Drucksachen, die diesem historischen Ort gerecht werden.',
      ),
      l(
        'Nous avons dessiné un motif à partir des armoiries, imprimé le photowall en grand format, les chevalets « Reserved » et les programmes, puis tout expédié d’Alger à Schwyz en rouleaux.',
        'We designed a pattern from the coat of arms, printed the large-format photo wall, the “Reserved” table cards and the programmes, then shipped everything in rolls from Algiers to Schwyz.',
        'صممنا نقشًا انطلاقًا من شعار الكانتون، وطبعنا جدار الصور بالحجم الكبير وبطاقات «Reserved» والبرامج، ثم شحنّا كل شيء في لفائف من الجزائر إلى شفيتس.',
        'Wir entwickelten ein Muster aus dem Wappen, druckten die großformatige Fotowand, die „Reserved“-Tischkarten und die Programme und verschickten alles gerollt von Algier nach Schwyz.',
      ),
    ],
    deliverables: [
      l('Photowall grand format', 'Large-format photo wall', 'جدار صور كبير الحجم', 'Großformatige Fotowand'),
      l('Chevalets « Reserved »', '“Reserved” table cards', 'بطاقات الطاولات «Reserved»', '„Reserved“-Tischkarten'),
      l('Programmes', 'Programmes', 'البرامج', 'Programme'),
      l('Expédition internationale', 'International shipping', 'الشحن الدولي', 'Internationaler Versand'),
    ],
    niches: ['print', 'design', 'events'],
    services: ['grand-format', 'conception-graphique', 'offset-numerique'],
    cover: 'backdrop-group',
    tone: '#7a1020',
    featured: true,
    media: [
      { src: 'backdrop-group', kind: 'img', wide: true, alt: l('Groupe devant le photowall imprimé, Rathaus de Schwyz', 'Group in front of the printed photo wall, Schwyz town hall', 'مجموعة أمام جدار الصور المطبوع، دار بلدية شفيتس', 'Gruppe vor der gedruckten Fotowand, Rathaus Schwyz') },
      { src: 'backdrop-print', kind: 'img', alt: l('Le motif aux armoiries imprimé, avant expédition', 'The coat-of-arms pattern printed, before shipping', 'النقش المطبوع قبل الشحن', 'Das gedruckte Wappenmuster vor dem Versand') },
      { src: 'rolls', kind: 'img', alt: l('Rouleaux prêts pour l’expédition', 'Rolls ready for shipping', 'لفائف جاهزة للشحن', 'Rollen bereit zum Versand') },
      { src: 'reserved', kind: 'img', alt: l('Chevalet « Reserved »', '“Reserved” table card', 'بطاقة طاولة «Reserved»', '„Reserved“-Tischkarte') },
      { src: 'programme', kind: 'img', alt: l('Programme de la session', 'Session programme', 'برنامج الجلسة', 'Programm der Session') },
      { src: 'session', kind: 'img', wide: true, alt: l('La session dans la salle du Grand Conseil', 'The session in the cantonal parliament hall', 'الجلسة في قاعة البرلمان الكانتوني', 'Die Session im Kantonsratssaal') },
      { src: 'team', kind: 'img', wide: true, alt: l('Participants devant le photowall', 'Participants in front of the photo wall', 'مشاركون أمام جدار الصور', 'Teilnehmende vor der Fotowand') },
    ],
  },
  {
    slug: 'astoria-ecsel-expo-2026',
    client: 'Astoria',
    year: '2026',
    place: l('ECSEL EXPO, Alger', 'ECSEL EXPO, Algiers', 'معرض ECSEL EXPO، الجزائر العاصمة', 'ECSEL EXPO, Algier'),
    title: l('Un stand habillé en moins de 12 heures', 'A stand dressed in under 12 hours', 'جناح جُهّز في أقل من 12 ساعة', 'Ein Messestand in unter 12 Stunden gestaltet'),
    scope: l(
      'Impression et pose : habillage des murs blancs du stand et supports imprimés (roll-up, flyers, cartes).',
      'Printing and installation: dressing the stand’s white walls, plus printed materials (roll-up, flyers, cards).',
      'طباعة وتركيب: تكسية الجدران البيضاء للجناح والمطبوعات (رول أب، مطويات، بطاقات).',
      'Druck und Montage: Gestaltung der weißen Standwände sowie Drucksachen (Roll-up, Flyer, Karten).',
    ),
    fact: l('Astoria : murs du stand habillés en moins de 12 heures.', 'Astoria: stand walls dressed in under 12 hours.', 'Astoria: تكسية جدران الجناح في أقل من 12 ساعة.', 'Astoria: Standwände in unter 12 Stunden gestaltet.'),
    body: [
      l(
        'À la veille de l’ECSEL EXPO 2026, le stand d’Astoria n’était qu’une cabine aux murs blancs. Il fallait le transformer avant l’ouverture.',
        'The day before ECSEL EXPO 2026 opened, Astoria’s stand was still a booth with bare white walls. It had to be transformed before the doors opened.',
        'عشية افتتاح ECSEL EXPO 2026، كان جناح Astoria مجرد جدران بيضاء. كان لا بد من تحويله قبل الافتتاح.',
        'Am Vorabend der ECSEL EXPO 2026 war der Stand von Astoria noch eine Kabine mit weißen Wänden. Er musste vor der Eröffnung verwandelt werden.',
      ),
      l(
        'À partir des fichiers du client, nous avons imprimé et posé l’habillage des murs, et livré le roll-up, les flyers et les cartes de visite : le tout en moins de 12 heures après la demande.',
        'From the client’s files, we printed and installed the wall dressing, and delivered the roll-up, flyers and business cards, all within 12 hours of the request.',
        'انطلاقًا من ملفات العميل، طبعنا تكسية الجدران وركّبناها، وسلّمنا الرول أب والمطويات وبطاقات الزيارة، كل ذلك في أقل من 12 ساعة من الطلب.',
        'Auf Basis der Kundendateien druckten und montierten wir die Wandgestaltung und lieferten Roll-up, Flyer und Visitenkarten, alles innerhalb von 12 Stunden nach der Anfrage.',
      ),
    ],
    deliverables: [
      l('Habillage des murs du stand', 'Stand wall dressing', 'تكسية جدران الجناح', 'Wandgestaltung des Stands'),
      l('Roll-up', 'Roll-up banner', 'رول أب', 'Roll-up'),
      l('Flyers et cartes de visite', 'Flyers and business cards', 'مطويات وبطاقات زيارة', 'Flyer und Visitenkarten'),
      l('Pose sur site, de nuit', 'On-site installation, overnight', 'تركيب في الموقع ليلًا', 'Montage vor Ort über Nacht'),
    ],
    niches: ['events', 'print'],
    services: ['stands', 'grand-format', 'offset-numerique'],
    cover: 'after',
    tone: '#0b2350',
    featured: true,
    media: [
      { src: 'before', kind: 'img', alt: l('Avant : le stand aux murs blancs', 'Before: the stand with white walls', 'قبل: الجناح بجدرانه البيضاء', 'Vorher: der Stand mit weißen Wänden') },
      { src: 'install-night', kind: 'img', alt: l('Pose de nuit', 'Overnight installation', 'التركيب ليلًا', 'Montage in der Nacht') },
      { src: 'after', kind: 'img', alt: l('Après : murs habillés et QR code', 'After: dressed walls and QR code', 'بعد: الجدران مكسوّة ورمز QR', 'Nachher: gestaltete Wände und QR-Code') },
      { src: 'rollup', kind: 'img', alt: l('Roll-up imprimé', 'Printed roll-up', 'رول أب مطبوع', 'Gedrucktes Roll-up') },
      { src: 'flyers', kind: 'img', alt: l('Flyers', 'Flyers', 'مطويات', 'Flyer') },
      { src: 'install', kind: 'video', alt: l('Massicotage des flyers', 'Cutting the flyers', 'قص المطويات', 'Zuschnitt der Flyer') },
      { src: 'cards', kind: 'img', alt: l('Cartes de visite', 'Business cards', 'بطاقات الزيارة', 'Visitenkarten') },
    ],
  },
  {
    slug: 'les-cahiers-du-praticien-campus-diabete',
    client: 'SDB Communication · Campus Diabète',
    year: '2026',
    place: l('Alger', 'Algiers', 'الجزائر العاصمة', 'Algier'),
    title: l('Les Cahiers du Praticien n°07 : 96 pages mises en page', 'Les Cahiers du Praticien no. 07: 96 pages laid out', 'Les Cahiers du Praticien العدد 07: إخراج 96 صفحة', 'Les Cahiers du Praticien Nr. 07: 96 Seiten gesetzt'),
    scope: l(
      'Conception éditoriale du magazine médical, présentation, attestations, dossard et banderole FR/AR de la course. Planification.',
      'Editorial design of the medical magazine, presentation deck, certificates, race bib and FR/AR banner. Planning.',
      'التصميم التحريري للمجلة الطبية، العرض التقديمي، الشهادات، رقم السباق واللافتة بالفرنسية والعربية. التخطيط.',
      'Editorial Design des Medizinmagazins, Präsentation, Urkunden, Startnummer und FR/AR-Banner. Planung.',
    ),
    fact: l('Les Cahiers du Praticien : 96 pages de magazine médical mises en page.', 'Les Cahiers du Praticien: 96 pages of a medical magazine laid out.', 'Les Cahiers du Praticien: إخراج 96 صفحة من مجلة طبية.', 'Les Cahiers du Praticien: 96 Seiten Medizinmagazin gesetzt.'),
    body: [
      l(
        'Campus Diabète 2026 réunissait une journée de formation médicale à l’IEPS (Université d’Alger 3) et une course de sensibilisation de 5 km. L’organisateur, SDB Communication, publie aussi Les Cahiers du Praticien.',
        'Campus Diabète 2026 combined a medical training day at IEPS (University of Algiers 3) and a 5 km awareness race. The organiser, SDB Communication, also publishes Les Cahiers du Praticien.',
        'جمع Campus Diabète 2026 بين يوم للتكوين الطبي في IEPS (جامعة الجزائر 3) وسباق توعوي لمسافة 5 كلم. المنظم SDB Communication هو أيضًا ناشر Les Cahiers du Praticien.',
        'Campus Diabète 2026 vereinte einen medizinischen Fortbildungstag am IEPS (Universität Algier 3) und einen 5-km-Aufklärungslauf. Der Veranstalter SDB Communication gibt auch Les Cahiers du Praticien heraus.',
      ),
      l(
        'Nous avons mis en page l’intégralité du numéro spécial (96 pages : couverture, éditorial, sommaire, articles, tableaux, pages partenaires ; les publicités étant fournies par les annonceurs), conçu la présentation de l’événement, les attestations, le dossard et la banderole bilingue de la course, et participé à la planification. L’impression n’a pas été réalisée par Inkova.',
        'We laid out the entire special issue (96 pages: cover, editorial, contents, articles, tables, partner pages; ads were supplied by advertisers), designed the event presentation, the certificates, the race bib and the bilingual race banner, and took part in the planning. Printing was not done by Inkova.',
        'أخرجنا العدد الخاص بالكامل (96 صفحة: الغلاف، الافتتاحية، الفهرس، المقالات، الجداول، صفحات الشركاء؛ أما الإعلانات فقدّمها المعلنون)، وصممنا عرض الفعالية والشهادات ورقم السباق واللافتة ثنائية اللغة، وشاركنا في التخطيط. لم تتم الطباعة من طرف Inkova.',
        'Wir setzten die gesamte Sonderausgabe (96 Seiten: Cover, Editorial, Inhalt, Artikel, Tabellen, Partnerseiten; Anzeigen wurden von den Inserenten geliefert), gestalteten die Präsentation, die Urkunden, die Startnummer und das zweisprachige Banner und wirkten an der Planung mit. Der Druck erfolgte nicht durch Inkova.',
      ),
    ],
    deliverables: [
      l('Mise en page du magazine (96 p.)', 'Magazine layout (96 pp.)', 'إخراج المجلة (96 صفحة)', 'Magazinsatz (96 S.)'),
      l('Présentation de l’événement', 'Event presentation deck', 'العرض التقديمي للفعالية', 'Eventpräsentation'),
      l('Attestations de participation', 'Participation certificates', 'شهادات المشاركة', 'Teilnahmeurkunden'),
      l('Dossard et banderole FR/AR', 'Race bib and FR/AR banner', 'رقم السباق واللافتة بالفرنسية والعربية', 'Startnummer und FR/AR-Banner'),
    ],
    niches: ['design', 'strategy'],
    services: ['conception-graphique', 'organisation-evenements'],
    cover: 'magazine',
    tone: '#0d4f8b',
    featured: true,
    media: [
      { src: 'magazine', kind: 'img', wide: true, alt: l('Couverture et pages intérieures du n°07', 'Cover and inside pages of issue 07', 'غلاف وصفحات داخلية من العدد 07', 'Cover und Innenseiten der Ausgabe 07') },
      { src: 'cover-stage', kind: 'img', alt: l('La couverture projetée lors de la journée', 'The cover on screen during the event', 'الغلاف معروضًا خلال الفعالية', 'Das Cover auf der Leinwand') },
      { src: 'group-banner', kind: 'img', wide: true, alt: l('Photo de groupe devant la banderole', 'Group photo with the banner', 'صورة جماعية أمام اللافتة', 'Gruppenfoto mit Banner') },
      { src: 'partners-page', kind: 'img', alt: l('Page partenaires du magazine imprimé', 'Partners page in the printed magazine', 'صفحة الشركاء في المجلة المطبوعة', 'Partnerseite im gedruckten Magazin') },
    ],
  },
  {
    slug: 'amk-onglerie',
    client: 'AMK Onglerie',
    year: '2026',
    place: l('Tiaret', 'Tiaret', 'تيارت', 'Tiaret'),
    title: l('AMK Onglerie : une marque créée de A à Z', 'AMK Onglerie: a brand built from A to Z', 'AMK Onglerie: علامة بُنيت من الألف إلى الياء', 'AMK Onglerie: eine Marke von A bis Z'),
    scope: l(
      'Logo et mascotte, charte de 27 pages, coffret press-on, cartes, stickers, templates Instagram, impression et site vitrine.',
      'Logo and mascot, 27-page brand guidelines, press-on box, cards, stickers, Instagram templates, printing and showcase website.',
      'الشعار والتميمة، دليل هوية من 27 صفحة، علبة الأظافر، البطاقات، الملصقات، قوالب إنستغرام، الطباعة والموقع.',
      'Logo und Maskottchen, 27-seitiger Styleguide, Press-on-Box, Karten, Sticker, Instagram-Templates, Druck und Website.',
    ),
    fact: l('AMK : identité, charte de 27 pages, packaging imprimé et site web.', 'AMK: identity, 27-page guidelines, printed packaging and website.', 'AMK: هوية، دليل من 27 صفحة، تغليف مطبوع وموقع ويب.', 'AMK: Identität, 27-seitiger Styleguide, gedruckte Verpackung und Website.'),
    body: [
      l(
        'AMK Onglerie vend des press-on nails faits main, livrés partout en Algérie. La marque devait partir de zéro : image, packaging et vitrine en ligne.',
        'AMK Onglerie sells handmade press-on nails delivered across Algeria. The brand had to start from scratch: image, packaging and an online showcase.',
        'تبيع AMK Onglerie أظافر لاصقة مصنوعة يدويًا وتوصلها إلى كل الجزائر. كان على العلامة أن تبدأ من الصفر: الصورة، التغليف والواجهة الرقمية.',
        'AMK Onglerie verkauft handgemachte Press-on-Nails mit Lieferung in ganz Algerien. Die Marke musste bei null beginnen: Auftritt, Verpackung und Online-Schaufenster.',
      ),
      l(
        'Nous avons créé le logo et sa mascotte, une charte de 27 pages, le coffret et sa notice, les cartes (rendez-vous, fidélité, cadeau, remerciement), les stickers, les templates Instagram, puis imprimé l’ensemble et conçu le site vitrine trilingue.',
        'We created the logo and its mascot, 27-page brand guidelines, the box and its how-to insert, the cards (appointment, loyalty, gift, thank-you), the stickers and Instagram templates, then printed everything and built the trilingual showcase website.',
        'صممنا الشعار وتميمته، ودليل هوية من 27 صفحة، والعلبة ونشرة الاستعمال، والبطاقات (موعد، وفاء، هدية، شكر)، والملصقات وقوالب إنستغرام، ثم طبعنا الكل وأنجزنا موقعًا بثلاث لغات.',
        'Wir gestalteten Logo und Maskottchen, einen 27-seitigen Styleguide, Box und Anleitung, die Karten (Termin, Treue, Geschenk, Dank), Sticker und Instagram-Templates, druckten alles und bauten die dreisprachige Website.',
      ),
    ],
    deliverables: [
      l('Logo, mascotte et charte (27 p.)', 'Logo, mascot and guidelines (27 pp.)', 'الشعار والتميمة والدليل (27 صفحة)', 'Logo, Maskottchen und Styleguide (27 S.)'),
      l('Coffret press-on et notice', 'Press-on box and insert', 'علبة الأظافر والنشرة', 'Press-on-Box und Beileger'),
      l('Cartes, stickers, templates', 'Cards, stickers, templates', 'بطاقات، ملصقات، قوالب', 'Karten, Sticker, Templates'),
      l('Site vitrine FR/AR/EN', 'FR/AR/EN showcase website', 'موقع بالفرنسية والعربية والإنجليزية', 'Website FR/AR/EN'),
    ],
    niches: ['design', 'print', 'web'],
    services: ['identite-visuelle', 'offset-numerique', 'sites-web'],
    cover: 'flatlay',
    tone: '#3b2219',
    featured: true,
    media: [
      { src: 'flatlay', kind: 'img', wide: true, alt: l('Le kit imprimé : coffret, cartes, stickers', 'The printed kit: box, cards, stickers', 'المجموعة المطبوعة: علبة، بطاقات، ملصقات', 'Das gedruckte Kit: Box, Karten, Sticker') },
      { src: 'guidelines', kind: 'img', wide: true, alt: l('Extraits de la charte graphique', 'Pages from the brand guidelines', 'صفحات من دليل الهوية', 'Seiten aus dem Styleguide') },
      { src: 'box', kind: 'video', alt: l('Ouverture du coffret press-on', 'Opening the press-on box', 'فتح علبة الأظافر', 'Öffnen der Press-on-Box') },
      { src: 'press-on-kit', kind: 'img', alt: l('Notice et press-on nails', 'Insert and press-on nails', 'النشرة والأظافر', 'Beileger und Press-on-Nails') },
      { src: 'cards', kind: 'img', alt: l('Cartes rendez-vous et fidélité', 'Appointment and loyalty cards', 'بطاقات الموعد والوفاء', 'Termin- und Treuekarten') },
      { src: 'gift-card', kind: 'img', alt: l('Carte cadeau', 'Gift card', 'بطاقة هدية', 'Geschenkkarte') },
      { src: 'thank-you', kind: 'img', alt: l('Carte de remerciement', 'Thank-you card', 'بطاقة شكر', 'Dankeskarte') },
    ],
  },
  {
    slug: 'career-pro-kit',
    client: 'Career Pro Kit',
    year: '2026',
    place: l('International', 'International', 'دولي', 'International'),
    title: l('Career Pro Kit : logo, stratégie de contenu et direction artistique', 'Career Pro Kit: logo, content strategy and art direction', 'Career Pro Kit: الشعار واستراتيجية المحتوى والإدارة الفنية', 'Career Pro Kit: Logo, Content-Strategie und Art Direction'),
    scope: l(
      'Création du logo, guide de style, calendrier éditorial TikTok · Instagram · Facebook et publications trilingues.',
      'Logo design, style guide, TikTok · Instagram · Facebook content calendar and trilingual posts.',
      'تصميم الشعار، دليل الأسلوب، تقويم المحتوى لتيك توك وإنستغرام وفيسبوك ومنشورات بثلاث لغات.',
      'Logo, Styleguide, Redaktionsplan für TikTok · Instagram · Facebook und dreisprachige Posts.',
    ),
    fact: l('Career Pro Kit : logo, guide de style et calendrier éditorial sur 3 réseaux.', 'Career Pro Kit: logo, style guide and a content calendar across 3 networks.', 'Career Pro Kit: شعار ودليل أسلوب وتقويم محتوى على 3 شبكات.', 'Career Pro Kit: Logo, Styleguide und Redaktionsplan für 3 Netzwerke.'),
    body: [
      l(
        'Career Pro Kit propose des CV prêts à l’emploi en anglais, espagnol et français. La marque avait besoin d’une identité et d’une présence sociale crédibles auprès de candidats exigeants.',
        'Career Pro Kit offers ready-to-use resumes in English, Spanish and French. The brand needed an identity and a social presence credible to demanding job seekers.',
        'يقدم Career Pro Kit سيرًا ذاتية جاهزة بالإنجليزية والإسبانية والفرنسية. احتاجت العلامة إلى هوية وحضور اجتماعي يثق بهما الباحثون عن عمل.',
        'Career Pro Kit bietet gebrauchsfertige Lebensläufe auf Englisch, Spanisch und Französisch. Die Marke brauchte eine Identität und Social-Präsenz, die anspruchsvolle Bewerber überzeugt.',
      ),
      l(
        'Nous avons créé le logo (un « C » qui devient une flèche montante) et ses variantes, un guide de style pour les visuels, le calendrier éditorial du premier mois et les consignes de chaque publication. Les visuels des posts ont été générés par IA à partir de notre guide.',
        'We created the logo (a “C” that turns into a rising arrow) and its variants, a visual style guide, the first month’s content calendar and the brief for each post. Post visuals were AI-generated from our guide.',
        'صممنا الشعار (حرف «C» يتحول إلى سهم صاعد) ومتغيراته، ودليل الأسلوب البصري، وتقويم محتوى الشهر الأول وتوجيهات كل منشور. أُنتجت مرئيات المنشورات بالذكاء الاصطناعي انطلاقًا من دليلنا.',
        'Wir entwickelten das Logo (ein „C“, das zum steigenden Pfeil wird) und seine Varianten, einen visuellen Styleguide, den Redaktionsplan für den ersten Monat und das Briefing für jeden Post. Die Post-Visuals wurden auf Basis unseres Guides per KI erzeugt.',
      ),
    ],
    deliverables: [
      l('Logo et 5 variantes', 'Logo and 5 variants', 'الشعار و5 متغيرات', 'Logo und 5 Varianten'),
      l('Guide de style visuel', 'Visual style guide', 'دليل الأسلوب البصري', 'Visueller Styleguide'),
      l('Calendrier éditorial (mois 1)', 'Content calendar (month 1)', 'تقويم المحتوى (الشهر الأول)', 'Redaktionsplan (Monat 1)'),
      l('Direction artistique des posts', 'Art direction of posts', 'الإدارة الفنية للمنشورات', 'Art Direction der Posts'),
    ],
    niches: ['digital', 'content', 'design'],
    services: ['social-media', 'identite-visuelle'],
    cover: 'posts',
    tone: '#1B2A4B',
    featured: true,
    media: [
      { src: 'logos', kind: 'img', wide: true, alt: l('Le logo et ses variantes', 'The logo and its variants', 'الشعار ومتغيراته', 'Das Logo und seine Varianten') },
      { src: 'posts', kind: 'img', wide: true, alt: l('Publications et carrousels', 'Posts and carousels', 'منشورات ومنشورات متعددة الصور', 'Posts und Karussells') },
      { src: 'brand-board', kind: 'img', wide: true, alt: l('Planche de style', 'Style board', 'لوحة الأسلوب', 'Style-Board') },
    ],
  },
  {
    slug: 'dtf-gilets-crds-daguiani',
    client: 'CRDS · DAGUIANI',
    year: '2026',
    place: l('Algérie', 'Algeria', 'الجزائر', 'Algerien'),
    title: l('Gilets haute visibilité marqués en DTF', 'Hi-vis vests marked with DTF', 'سترات عالية الوضوح مطبوعة بتقنية DTF', 'Warnwesten mit DTF-Veredelung'),
    scope: l('Transfert DTF et pressage à chaud des logos dos et poitrine.', 'DTF transfer and heat-pressing of back and chest logos.', 'نقل DTF وكبس حراري لشعارات الظهر والصدر.', 'DTF-Transfer und Heißpressen der Rücken- und Brustlogos.'),
    fact: l('CRDS & DAGUIANI : logos dos et poitrine pressés en DTF sur gilets.', 'CRDS & DAGUIANI: back and chest logos heat-pressed in DTF on vests.', 'CRDS وDAGUIANI: شعارات الظهر والصدر مكبوسة بتقنية DTF على السترات.', 'CRDS & DAGUIANI: Rücken- und Brustlogos per DTF auf Westen gepresst.'),
    body: [
      l('Deux entreprises avaient besoin de gilets haute visibilité à leurs couleurs, lisibles de loin et résistants au travail sur chantier.', 'Two companies needed branded hi-vis vests, readable from afar and tough enough for site work.', 'احتاجت شركتان إلى سترات عالية الوضوح بألوانهما، مقروءة من بعيد ومقاومة لظروف العمل في الورشات.', 'Zwei Unternehmen brauchten Warnwesten in ihren Farben, gut lesbar und robust für die Baustelle.'),
      l('Nous avons imprimé les logos en DTF et les avons pressés à chaud au dos et sur la poitrine, gilet par gilet.', 'We printed the logos in DTF and heat-pressed them on the back and chest, vest by vest.', 'طبعنا الشعارات بتقنية DTF وكبسناها حراريًا على الظهر والصدر، سترة بسترة.', 'Wir druckten die Logos im DTF-Verfahren und pressten sie Weste für Weste auf Rücken und Brust.'),
    ],
    deliverables: [
      l('Impression DTF', 'DTF printing', 'طباعة DTF', 'DTF-Druck'),
      l('Pressage à chaud dos + poitrine', 'Heat-press, back + chest', 'كبس حراري للظهر والصدر', 'Heißpressen Rücken + Brust'),
    ],
    niches: ['print'],
    services: ['dtf'],
    cover: 'vest-back',
    tone: '#2a3a05',
    featured: true,
    media: [
      { src: 'press', kind: 'video', alt: l('Presse à chaud en action', 'Heat press in action', 'المكبس الحراري أثناء العمل', 'Die Heißpresse in Aktion') },
      { src: 'vest-back', kind: 'img', alt: l('Logo au dos du gilet', 'Logo on the back of the vest', 'الشعار على ظهر السترة', 'Logo auf dem Rücken der Weste') },
      { src: 'vest', kind: 'video', alt: l('Gilet terminé', 'Finished vest', 'السترة جاهزة', 'Fertige Weste') },
    ],
  },
  {
    slug: 'undeniable-mastermind-dominicaine',
    client: 'Undeniable',
    year: '2025',
    place: l('République dominicaine', 'Dominican Republic', 'جمهورية الدومينيكان', 'Dominikanische Republik'),
    title: l('Un mastermind en République dominicaine : les supports imprimés', 'A mastermind in the Dominican Republic: the printed materials', 'ماستر مايند في جمهورية الدومينيكان: المطبوعات', 'Ein Mastermind in der Dominikanischen Republik: die Drucksachen'),
    scope: l(
      'Supports imprimés de « The Agency Mastermind 2025 », masterclass privée organisée par Undeniable au Blue Jack Tar Resort.',
      'Printed materials for “The Agency Mastermind 2025”, a private masterclass run by Undeniable at the Blue Jack Tar Resort.',
      'مطبوعات «The Agency Mastermind 2025»، ماستر كلاس خاصة نظمتها Undeniable في منتجع Blue Jack Tar.',
      'Drucksachen für „The Agency Mastermind 2025“, eine private Masterclass von Undeniable im Blue Jack Tar Resort.',
    ),
    fact: l('Undeniable : supports imprimés pour une masterclass en République dominicaine.', 'Undeniable: printed materials for a masterclass in the Dominican Republic.', 'Undeniable: مطبوعات لماستر كلاس في جمهورية الدومينيكان.', 'Undeniable: Drucksachen für eine Masterclass in der Dominikanischen Republik.'),
    body: [
      l(
        'Du 28 au 30 mars 2025, Undeniable réunissait au Blue Jack Tar Resort, en République dominicaine, une trentaine d’agences marketing et de coachs pour un mastermind privé, « The Agency Mastermind 2025 ».',
        'From 28 to 30 March 2025, Undeniable brought around thirty marketing agencies and coaches together at the Blue Jack Tar Resort in the Dominican Republic for a private mastermind, “The Agency Mastermind 2025”.',
        'من 28 إلى 30 مارس 2025، جمعت Undeniable في منتجع Blue Jack Tar بجمهورية الدومينيكان نحو ثلاثين وكالة تسويق ومدربًا في ماستر مايند خاص بعنوان «The Agency Mastermind 2025».',
        'Vom 28. bis 30. März 2025 versammelte Undeniable rund dreißig Marketingagenturen und Coaches im Blue Jack Tar Resort in der Dominikanischen Republik zu einem privaten Mastermind, „The Agency Mastermind 2025“.',
      ),
      l('Inkova a réalisé les supports imprimés de l’événement.', 'Inkova produced the event’s printed materials.', 'أنجزت Inkova مطبوعات الحدث.', 'Inkova produzierte die Drucksachen der Veranstaltung.'),
    ],
    deliverables: [l('Supports imprimés de l’événement', 'Event printed materials', 'مطبوعات الحدث', 'Drucksachen der Veranstaltung')],
    niches: ['print', 'events'],
    services: ['grand-format', 'offset-numerique'],
    cover: 'photowall',
    tone: '#123a5c',
    media: [
      { src: 'photowall', kind: 'img', wide: true, alt: l('Participants devant le fond « The Agency Mastermind 2025 »', 'Attendees in front of the “The Agency Mastermind 2025” backdrop', 'مشاركون أمام خلفية «The Agency Mastermind 2025»', 'Teilnehmende vor der Wand „The Agency Mastermind 2025“') },
      { src: 'workshop', kind: 'img', alt: l('Atelier de travail en petits groupes', 'Small-group working session', 'ورشة عمل في مجموعات صغيرة', 'Arbeitssession in Kleingruppen') },
      { src: 'room', kind: 'img', alt: l('La salle pendant une intervention', 'The room during a talk', 'القاعة أثناء مداخلة', 'Der Saal während eines Vortrags') },
      { src: 'stage', kind: 'img', alt: l('Intervention sur scène', 'Talk on stage', 'مداخلة على المنصة', 'Vortrag auf der Bühne') },
      { src: 'beach', kind: 'img', wide: true, alt: l('Les participants au Blue Jack Tar Resort', 'Attendees at the Blue Jack Tar Resort', 'المشاركون في منتجع Blue Jack Tar', 'Teilnehmende im Blue Jack Tar Resort') },
    ],
  },
  {
    slug: 'salvino-beauty-365',
    client: 'Salvino Beauty',
    year: '2026',
    place: l('Algérie', 'Algeria', 'الجزائر', 'Algerien'),
    title: l('Packaging parfum « 365 » : de l’épreuve au pliage', '“365” perfume packaging: from proof to fold', 'تغليف عطر «365»: من التجربة إلى الطي', 'Parfümverpackung „365“: vom Proof bis zur Faltung'),
    scope: l(
      'Production uniquement : ajustements prépresse du fichier client, impression, découpe au plotter et pliage.',
      'Production only: pre-press adjustments to the client’s file, printing, plotter die-cutting and folding.',
      'إنتاج فقط: تعديلات ما قبل الطباعة على ملف العميل، الطباعة، القص بالبلوتر والطي.',
      'Nur Produktion: Druckvorstufe der Kundendatei, Druck, Plotter-Stanzung und Faltung.',
    ),
    fact: l('Salvino Beauty : étuis parfum imprimés, découpés au plotter et pliés.', 'Salvino Beauty: perfume boxes printed, plotter-cut and folded.', 'Salvino Beauty: علب عطور مطبوعة ومقصوصة بالبلوتر ومطوية.', 'Salvino Beauty: Parfümschachteln gedruckt, geplottet und gefaltet.'),
    body: [
      l('Salvino Beauty lançait ses eaux de parfum « 365 » pour femme et pour homme et avait besoin des étuis.', 'Salvino Beauty was launching its “365” eaux de parfum for women and men and needed the boxes.', 'كانت Salvino Beauty تطلق عطور «365» للنساء والرجال واحتاجت إلى العلب.', 'Salvino Beauty brachte die Eaux de Parfum „365“ für Damen und Herren heraus und brauchte die Schachteln.'),
      l('Le design est celui du client. Nous avons ajusté le fichier pour l’impression, imprimé les feuilles, découpé les étuis au plotter et assuré le pliage.', 'The design is the client’s own. We adjusted the file for print, printed the sheets, die-cut the boxes on a plotter and folded them.', 'التصميم من إنجاز العميل. عدّلنا الملف للطباعة، وطبعنا الأوراق، وقصصنا العلب بالبلوتر وتولّينا الطي.', 'Das Design stammt vom Kunden. Wir bereiteten die Datei für den Druck vor, druckten die Bögen, stanzten die Schachteln per Plotter und falteten sie.'),
    ],
    deliverables: [
      l('Prépresse', 'Pre-press', 'ما قبل الطباعة', 'Druckvorstufe'),
      l('Impression des étuis', 'Box printing', 'طباعة العلب', 'Schachteldruck'),
      l('Découpe plotter et pliage', 'Plotter cutting and folding', 'القص بالبلوتر والطي', 'Plotterschnitt und Faltung'),
    ],
    niches: ['print'],
    services: ['offset-numerique'],
    cover: 'boxes',
    tone: '#1a1a1a',
    media: [
      { src: 'boxes', kind: 'img', alt: l('Étuis « 365 » pour femme et pour homme', '“365” boxes for women and men', 'علب «365» للنساء والرجال', '„365“-Schachteln für Damen und Herren') },
      { src: 'plotter', kind: 'img', alt: l('Découpe au plotter', 'Plotter die-cutting', 'القص بالبلوتر', 'Plotter-Stanzung') },
      { src: 'flat-sheet', kind: 'img', alt: l('Étui à plat avant pliage', 'Flat box before folding', 'العلبة مسطحة قبل الطي', 'Schachtel flach vor dem Falten') },
      { src: 'boxes-open', kind: 'img', alt: l('Étuis terminés', 'Finished boxes', 'علب جاهزة', 'Fertige Schachteln') },
    ],
  },
  {
    slug: 'bosco-led-wall',
    client: 'Bosco',
    year: '2026',
    place: l('Algérie', 'Algeria', 'الجزائر', 'Algerien'),
    title: l('Bosco : animation du mur LED', 'Bosco: LED wall animation', 'Bosco: تحريك الشاشة الجدارية LED', 'Bosco: Animation der LED-Wand'),
    scope: l('Contenus animés pour le mur LED du lieu, dont l’animation du logo du client.', 'Animated content for the venue’s LED wall, including an animation of the client’s logo.', 'محتوى متحرك لشاشة LED الجدارية في المكان، بما في ذلك تحريك شعار العميل.', 'Animierte Inhalte für die LED-Wand des Lokals, inklusive Animation des Kundenlogos.'),
    fact: l('Bosco : contenus animés pour le mur LED, dont l’animation du logo.', 'Bosco: animated content for the LED wall, including the logo animation.', 'Bosco: محتوى متحرك للشاشة الجدارية، بما في ذلك تحريك الشعار.', 'Bosco: animierte Inhalte für die LED-Wand, inklusive Logo-Animation.'),
    body: [
      l('Bosco, restaurant festif, voulait faire vivre le grand mur LED de sa salle pendant les soirées.', 'Bosco, a festive restaurant, wanted to bring the big LED wall of its room to life during events.', 'أراد مطعم Bosco الاحتفالي إحياء شاشته الجدارية الكبيرة خلال السهرات.', 'Das Eventrestaurant Bosco wollte seine große LED-Wand bei Abendveranstaltungen beleben.'),
      l('Nous avons animé les contenus diffusés sur le mur, dont une animation de 30 secondes du logo du client (le logo n’a pas été créé par Inkova).', 'We animated the content shown on the wall, including a 30-second animation of the client’s logo (the logo itself was not designed by Inkova).', 'حرّكنا المحتوى المعروض على الشاشة، بما في ذلك تحريك شعار العميل لمدة 30 ثانية (الشعار نفسه ليس من تصميم Inkova).', 'Wir animierten die Inhalte für die Wand, darunter eine 30-sekündige Animation des Kundenlogos (das Logo selbst stammt nicht von Inkova).'),
    ],
    deliverables: [
      l('Animation du logo (30 s)', 'Logo animation (30 s)', 'تحريك الشعار (30 ثانية)', 'Logo-Animation (30 s)'),
      l('Contenus pour mur LED', 'LED wall content', 'محتوى للشاشة الجدارية', 'Inhalte für die LED-Wand'),
    ],
    niches: ['content'],
    services: ['motion-design'],
    cover: 'logo-reveal',
    coverKind: 'video',
    tone: '#173d1f',
    media: [
      { src: 'logo-reveal', kind: 'video', wide: true, alt: l('Animation du logo Bosco', 'Bosco logo animation', 'تحريك شعار Bosco', 'Bosco-Logo-Animation') },
      { src: 'led', kind: 'video', alt: l('Le mur LED pendant une soirée', 'The LED wall during an evening', 'الشاشة الجدارية خلال سهرة', 'Die LED-Wand an einem Abend') },
    ],
  },
  {
    slug: 'festival-du-zaccar',
    client: 'A.ASMA.RESP · SDB Communication',
    year: '2026',
    place: l('Djelfa', 'Djelfa', 'الجلفة', 'Djelfa'),
    title: l('Festival du Zaccar : identité, contenus et co-organisation', 'Festival du Zaccar: identity, content and co-organisation', 'مهرجان زكار: الهوية والمحتوى والمشاركة في التنظيم', 'Festival du Zaccar: Identität, Inhalte und Mitorganisation'),
    scope: l(
      'Système graphique, affiches FR/AR, carrousels en trois langues, voix off motion design, planification et co-organisation.',
      'Graphic system, FR/AR posters, carousels in three languages, motion-design voice-over, planning and co-organisation.',
      'نظام بصري، ملصقات بالفرنسية والعربية، منشورات بثلاث لغات، تعليق صوتي للموشن ديزاين، تخطيط ومشاركة في التنظيم.',
      'Grafiksystem, FR/AR-Plakate, Karussells in drei Sprachen, Motion-Design-Voice-over, Planung und Mitorganisation.',
    ),
    fact: l('Festival du Zaccar : identité, 24 visuels en 3 langues et co-organisation.', 'Festival du Zaccar: identity, 24 visuals in 3 languages and co-organisation.', 'مهرجان زكار: هوية و24 تصميمًا بثلاث لغات ومشاركة في التنظيم.', 'Festival du Zaccar: Identität, 24 Visuals in 3 Sprachen und Mitorganisation.'),
    body: [
      l('Le Festival du Zaccar, à Djelfa, réunissait en mai 2026 un semi-marathon, un symposium médical, une caravane médicale et un concert.', 'In May 2026, the Festival du Zaccar in Djelfa brought together a half marathon, a medical symposium, a medical caravan and a concert.', 'جمع مهرجان زكار بالجلفة في ماي 2026 نصف ماراثون وملتقى طبيًا وقافلة طبية وحفلًا.', 'Das Festival du Zaccar in Djelfa vereinte im Mai 2026 einen Halbmarathon, ein medizinisches Symposium, eine medizinische Karawane und ein Konzert.'),
      l('Nous avons créé le système graphique de l’événement, les affiches en français et en arabe, 24 visuels de carrousel en trois langues et les textes de voix off du motion design, et participé à la planification et à l’organisation. L’impression n’a pas été réalisée par Inkova.', 'We created the event’s graphic system, the French and Arabic posters, 24 carousel visuals in three languages and the motion-design voice-over scripts, and took part in planning and organising. Printing was not done by Inkova.', 'صممنا النظام البصري للمهرجان والملصقات بالفرنسية والعربية و24 تصميمًا بثلاث لغات ونصوص التعليق الصوتي، وشاركنا في التخطيط والتنظيم. لم تتم الطباعة من طرف Inkova.', 'Wir entwickelten das Grafiksystem, die Plakate auf Französisch und Arabisch, 24 Karussell-Visuals in drei Sprachen und die Voice-over-Texte und wirkten an Planung und Organisation mit. Der Druck erfolgte nicht durch Inkova.'),
    ],
    deliverables: [
      l('Système graphique', 'Graphic system', 'النظام البصري', 'Grafiksystem'),
      l('Affiches FR/AR', 'FR/AR posters', 'ملصقات بالفرنسية والعربية', 'FR/AR-Plakate'),
      l('24 visuels en 3 langues', '24 visuals in 3 languages', '24 تصميمًا بثلاث لغات', '24 Visuals in 3 Sprachen'),
      l('Co-organisation', 'Co-organisation', 'المشاركة في التنظيم', 'Mitorganisation'),
    ],
    niches: ['content', 'design', 'events'],
    services: ['organisation-evenements', 'conception-graphique', 'motion-design'],
    tone: '#3a2a0c',
    media: [],
  },
  {
    slug: 'el-kantara-marathon',
    client: 'A.ASMA.RESP',
    year: '2026',
    place: l('El Kantara', 'El Kantara', 'القنطرة', 'El Kantara'),
    title: l('El Kantara Marathon : visuels, vidéo et planification', 'El Kantara Marathon: visuals, video and planning', 'ماراثون القنطرة: مرئيات وفيديو وتخطيط', 'El Kantara Marathon: Visuals, Video und Planung'),
    scope: l('Conception des visuels, vidéographie et planification de l’événement.', 'Visual design, videography and event planning.', 'تصميم المرئيات والتصوير بالفيديو وتخطيط الفعالية.', 'Gestaltung der Visuals, Videografie und Eventplanung.'),
    fact: l('El Kantara Marathon : visuels, tournage vidéo et planification.', 'El Kantara Marathon: visuals, video shoot and planning.', 'ماراثون القنطرة: مرئيات وتصوير وتخطيط.', 'El Kantara Marathon: Visuals, Videodreh und Planung.'),
    body: [
      l('Le 14 février 2026, El Kantara accueillait un marathon (parcours de 12 km, de Branis à Djemorah) organisé par A.ASMA.RESP.', 'On 14 February 2026, El Kantara hosted a marathon (12 km route from Branis to Djemorah) organised by A.ASMA.RESP.', 'في 14 فيفري 2026، احتضنت القنطرة ماراثونًا (مسار 12 كلم من برانيس إلى جمورة) نظمته A.ASMA.RESP.', 'Am 14. Februar 2026 fand in El Kantara ein Marathon statt (12-km-Strecke von Branis nach Djemorah), organisiert von A.ASMA.RESP.'),
      l('Nous avons conçu les visuels de l’événement, filmé la course et participé à sa planification.', 'We designed the event visuals, filmed the race and took part in planning it.', 'صممنا مرئيات الفعالية وصوّرنا السباق وشاركنا في تخطيطه.', 'Wir gestalteten die Visuals, filmten den Lauf und wirkten an der Planung mit.'),
    ],
    deliverables: [
      l('Affiche et visuels', 'Poster and visuals', 'الملصق والمرئيات', 'Plakat und Visuals'),
      l('Vidéographie', 'Videography', 'التصوير بالفيديو', 'Videografie'),
      l('Planification', 'Planning', 'التخطيط', 'Planung'),
    ],
    niches: ['content', 'events'],
    services: ['production-video', 'organisation-evenements'],
    tone: '#4a1d0a',
    cover: 'poster',
    media: [
      { src: 'poster', kind: 'img', wide: true, alt: l('Affiche du Marathon El Kantara, 14 février 2026', 'El Kantara Marathon poster, 14 February 2026', 'ملصق ماراثون القنطرة، 14 فيفري 2026', 'Plakat des El-Kantara-Marathons, 14. Februar 2026') },
    ],
  },
  {
    slug: 'formatech-expo-interviews',
    client: 'FormaTech Expo',
    year: '2026',
    place: l('FormaTech Expo', 'FormaTech Expo', 'معرض FormaTech', 'FormaTech Expo'),
    title: l('FormaTech Expo : interviews vidéo d’exposants', 'FormaTech Expo: video interviews with exhibitors', 'معرض FormaTech: مقابلات مصورة مع العارضين', 'FormaTech Expo: Video-Interviews mit Ausstellern'),
    scope: l('Interviews vidéo d’exposants réalisées par Inkova sur le salon.', 'Video interviews with exhibitors, produced by Inkova at the show.', 'مقابلات مصورة مع العارضين أنجزتها Inkova في المعرض.', 'Video-Interviews mit Ausstellern, von Inkova auf der Messe produziert.'),
    fact: l('FormaTech Expo : interviews vidéo d’exposants sur le salon.', 'FormaTech Expo: video interviews with exhibitors at the show.', 'معرض FormaTech: مقابلات مصورة مع العارضين.', 'FormaTech Expo: Video-Interviews mit Ausstellern auf der Messe.'),
    body: [
      l('Au salon FormaTech Expo, nous sommes allés à la rencontre des exposants du secteur de la formation.', 'At FormaTech Expo, we went to meet exhibitors from the training sector.', 'في معرض FormaTech، التقينا بعارضين من قطاع التكوين.', 'Auf der FormaTech Expo trafen wir Aussteller aus dem Bildungsbereich.'),
      l('Nous avons réalisé des interviews vidéo, notamment avec Algerian Holistic Center, CESI Algérie et Condor Academy.', 'We produced video interviews, including with Algerian Holistic Center, CESI Algérie and Condor Academy.', 'أنجزنا مقابلات مصورة، منها مع Algerian Holistic Center وCESI Algérie وCondor Academy.', 'Wir führten Video-Interviews, unter anderem mit Algerian Holistic Center, CESI Algérie und Condor Academy.'),
    ],
    deliverables: [l('Interviews vidéo', 'Video interviews', 'مقابلات مصورة', 'Video-Interviews')],
    niches: ['content'],
    services: ['production-video'],
    tone: '#0b2a36',
    media: [],
  },
  {
    slug: 'aviarib-rebranding',
    client: 'AVIARIB',
    year: '2026',
    place: l('Bouira', 'Bouira', 'البويرة', 'Bouira'),
    title: l('AVIARIB', 'AVIARIB', 'AVIARIB', 'AVIARIB'),
    scope: l('', '', '', ''),
    fact: l('', '', '', ''),
    body: [l('', '', '', ''), l('', '', '', '')],
    deliverables: [],
    niches: ['design', 'strategy'],
    services: ['identite-visuelle'],
    tone: '#1f3a1a',
    media: [],
    hidden: true,
  },
];

export const PUBLIC_WORK = WORK.filter((w) => !w.hidden);
export const workBySlug = (slug: string) => PUBLIC_WORK.find((w) => w.slug === slug);

/** Every photo exists as name.webp (1600px) and name-sm.webp (720px); videos as name.mp4 + poster name.webp. */
export const mediaUrl = (slug: string, src: string, size: 'lg' | 'sm' = 'lg') => `/work/${slug}/${src}${size === 'sm' ? '-sm' : ''}.webp`;
export const videoUrl = (slug: string, src: string) => `/work/${slug}/${src}.mp4`;
export const posterUrl = (slug: string, src: string) => `/work/${slug}/${src}.webp`;
