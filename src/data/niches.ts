import type { Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

/**
 * The 9 areas (7 original + Aménagement and Sécurité added with Brand Kit v3, Dec 2026), in order (decisions doc §5):
 * 01 Print → 02 Events → 03 Strategy → 04 Design → 05 Digital → 06 Web → 07 Content.
 * Copy = Inkova's real copy (master doc) where it exists, translated into EN/AR/DE.
 * The service lists are the ones confirmed so far; the full 49-service catalog
 * replaces them when Khaled supplies it (layout is count-agnostic).
 */

export type Accent = 'blue' | 'yellow' | 'magenta' | 'ink';
type L = Record<Lang, string>;

export interface NicheService {
  title: L;
  desc: L;
}

export interface NicheData {
  key: NicheKey;
  anchor: string; // id used on the home page chapters
  index: string;
  accent: Accent;
  dark: boolean;
  art: 'strategy' | 'design' | 'content' | 'digital' | 'web' | 'print' | 'events' | 'fitout' | 'security';
  name: L;
  short: L;
  tagline: L;
  intro: L;
  services: NicheService[];
  techniques?: NicheService[];
}

export const NICHE_DATA: NicheData[] = [
  {
    key: 'print',
    anchor: 'print',
    index: '01',
    accent: 'yellow',
    dark: false,
    art: 'print',
    name: {
      fr: 'Impression & Personnalisation',
      en: 'Printing & Personalization',
      ar: 'الطباعة والتخصيص',
      de: 'Druck & Personalisierung',
    },
    short: {
      fr: 'Offset, numérique, grand format, sérigraphie, DTF, DTF-UV',
      en: 'Offset, digital, large format, screen printing, DTF, DTF-UV',
      ar: 'أوفست، رقمي، طباعة كبيرة الحجم، سيريغرافيا، DTF، DTF-UV',
      de: 'Offset, Digital, Großformat, Siebdruck, DTF, DTF-UV',
    },
    tagline: {
      fr: 'L’expertise matière, tous supports, tous formats.',
      en: 'Material expertise, every medium, every format.',
      ar: 'خبرة في المواد، على كل الوسائط وبكل الأحجام.',
      de: 'Materialexpertise für jedes Medium und jedes Format.',
    },
    intro: {
      fr: 'INKOVA Communication met à votre service toute son expertise en conseil de matériaux et de mode d’impression, et ce sur tous les supports et pour tous les formats, qu’ils soient petits ou grands.',
      en: 'INKOVA Communication puts all its expertise in materials and printing methods at your service, on every medium and for every format, small or large.',
      ar: 'تضع INKOVA Communication خبرتها الكاملة في استشارات المواد وطرق الطباعة في خدمتك، على جميع الوسائط ولكل الأحجام، صغيرة كانت أم كبيرة.',
      de: 'INKOVA Communication stellt Ihnen ihre gesamte Expertise in Material- und Druckverfahrensberatung zur Verfügung – auf allen Medien und für alle Formate, ob klein oder groß.',
    },
    services: [
      {
        title: {
          fr: 'Impression offset & numérique',
          en: 'Offset & digital printing',
          ar: 'الطباعة الأوفست والرقمية',
          de: 'Offset- & Digitaldruck',
        },
        desc: {
          fr: 'Des solutions d’impression adaptées à tous types de supports et de quantités, avec des rendus de haute qualité, durables et esthétiques.',
          en: 'Printing solutions for every medium and every quantity, with high-quality, durable and beautiful results.',
          ar: 'حلول طباعة تناسب جميع أنواع الوسائط والكميات، بنتائج عالية الجودة ومتينة وجميلة.',
          de: 'Drucklösungen für alle Träger und Auflagen – hochwertig, langlebig und ästhetisch.',
        },
      },
      {
        title: {
          fr: 'Grand format & habillage d’espaces',
          en: 'Large format & space wrapping',
          ar: 'الطباعة كبيرة الحجم وتغليف المساحات',
          de: 'Großformat & Raumgestaltung',
        },
        desc: {
          fr: 'Bâches, panneaux et supports publicitaires de grande dimension, et l’habillage de vos espaces pour une visibilité optimale.',
          en: 'Banners, panels and large advertising media, plus the wrapping of your spaces for maximum visibility.',
          ar: 'لافتات وألواح ووسائط إعلانية كبيرة، مع تغليف مساحاتك لضمان أقصى درجات الظهور.',
          de: 'Banner, Paneele und großformatige Werbeträger sowie die Gestaltung Ihrer Räume für maximale Sichtbarkeit.',
        },
      },
      {
        title: {
          fr: 'Affichage extérieur',
          en: 'Outdoor advertising',
          ar: 'الإعلانات الخارجية',
          de: 'Außenwerbung',
        },
        desc: {
          fr: 'Conception, installation et location d’écrans publicitaires sur autoroute, en centre-ville et sur d’autres emplacements stratégiques.',
          en: 'Design, installation and rental of advertising screens on highways, in city centres and other strategic locations.',
          ar: 'تصميم وتركيب وتأجير شاشات إعلانية على الطرق السريعة وفي مراكز المدن ومواقع استراتيجية أخرى.',
          de: 'Konzeption, Installation und Vermietung von Werbebildschirmen an Autobahnen, in Innenstädten und an weiteren strategischen Standorten.',
        },
      },
    ],
    techniques: [
      {
        title: { fr: 'Sérigraphie', en: 'Screen printing', ar: 'الطباعة بالشاشة الحريرية', de: 'Siebdruck' },
        desc: {
          fr: 'Idéale pour les grandes séries : couleurs vives, résistantes et une excellente durabilité, parfaite pour les sacs, textiles et objets publicitaires.',
          en: 'Ideal for large runs: vivid, resistant colours and excellent durability, perfect for bags, textiles and promotional items.',
          ar: 'مثالية للكميات الكبيرة: ألوان زاهية ومقاومة ومتانة ممتازة، مناسبة للحقائب والمنسوجات والمواد الترويجية.',
          de: 'Ideal für Großauflagen: leuchtende, widerstandsfähige Farben und hervorragende Haltbarkeit – perfekt für Taschen, Textilien und Werbeartikel.',
        },
      },
      {
        title: { fr: 'DTF — Direct To Film', en: 'DTF — Direct To Film', ar: 'DTF — الطباعة على الفيلم', de: 'DTF — Direct To Film' },
        desc: {
          fr: 'Solution moderne pour le marquage textile : grande flexibilité, rendu précis et couleurs éclatantes, même sur de petites quantités.',
          en: 'A modern textile-marking solution: great flexibility, precise rendering and vibrant colours, even in small quantities.',
          ar: 'حل حديث للطباعة على النسيج: مرونة كبيرة ودقة عالية وألوان زاهية، حتى في الكميات الصغيرة.',
          de: 'Moderne Textilveredelung: große Flexibilität, präzise Wiedergabe und leuchtende Farben – auch bei kleinen Mengen.',
        },
      },
      {
        title: { fr: 'DTF-UV — Impression UV à plat', en: 'DTF-UV — Flatbed UV printing', ar: 'DTF-UV — الطباعة المسطحة بالأشعة فوق البنفسجية', de: 'DTF-UV — UV-Flachbettdruck' },
        desc: {
          fr: 'Impression directe sur surfaces rigides (stylos, blocs-notes, clés USB…) avec un rendu haut de gamme et une excellente résistance.',
          en: 'Direct printing on rigid surfaces (pens, notepads, USB keys…) with a premium finish and excellent resistance.',
          ar: 'طباعة مباشرة على الأسطح الصلبة (أقلام، دفاتر، مفاتيح USB…) بجودة راقية ومقاومة ممتازة.',
          de: 'Direktdruck auf festen Oberflächen (Stifte, Notizblöcke, USB-Sticks …) mit hochwertigem Finish und hoher Beständigkeit.',
        },
      },
    ],
  },
  {
    key: 'events',
    anchor: 'events',
    index: '02',
    accent: 'yellow',
    dark: true,
    art: 'events',
    name: {
      fr: 'Événementiel & Branding Expérientiel',
      en: 'Events & Experiential Branding',
      ar: 'الفعاليات والعلامة التجارية التجريبية',
      de: 'Events & Erlebnismarketing',
    },
    short: {
      fr: 'PLV, signalétique, stands, branding, goodies, organisation',
      en: 'POS displays, signage, stands, branding, goodies, events',
      ar: 'عروض نقاط البيع، اللافتات، الأجنحة، الهدايا، تنظيم الفعاليات',
      de: 'POS-Displays, Beschilderung, Messestände, Goodies, Events',
    },
    tagline: {
      fr: 'La marque prend vie dans l’espace.',
      en: 'Where the brand comes to life in space.',
      ar: 'حين تنبض العلامة بالحياة في المكان.',
      de: 'Wo die Marke im Raum lebendig wird.',
    },
    intro: {
      fr: 'Notre pôle le plus physique : conception, fabrication et installation d’univers de marque tangibles — stands, PLV, signalétique, espaces et événements.',
      en: 'Our most physical field: designing, producing and installing tangible brand worlds — stands, POS displays, signage, spaces and events.',
      ar: 'قطبنا الأكثر حضورًا في الواقع: تصميم وإنتاج وتركيب عوالم ملموسة للعلامة — أجنحة، عروض نقاط البيع، لافتات، مساحات وفعاليات.',
      de: 'Unser greifbarster Bereich: Konzeption, Produktion und Installation erlebbarer Markenwelten – Messestände, POS-Displays, Beschilderung, Räume und Events.',
    },
    services: [
      {
        title: { fr: 'PLV — Publicité sur le lieu de vente', en: 'POS displays', ar: 'الإعلان في نقاط البيع', de: 'POS-Werbung' },
        desc: {
          fr: 'Bois, métal, forex, plexi, verre ou carton… La matière est un vecteur de qualité et d’émotion : des matériaux bien choisis ancrent l’ADN de votre marque et plongent le client dans votre univers.',
          en: 'Wood, metal, forex, plexi, glass or cardboard… Material carries quality and emotion: well-chosen materials anchor your brand’s DNA and immerse customers in your world.',
          ar: 'خشب، معدن، فوركس، بليكسي، زجاج أو كرتون… المادة حاملة للجودة والعاطفة: المواد المختارة بعناية ترسّخ هوية علامتك وتغمر العميل في عالمك.',
          de: 'Holz, Metall, Forex, Plexi, Glas oder Karton … Material transportiert Qualität und Emotion: Gut gewählte Materialien verankern die DNA Ihrer Marke und lassen Kunden in Ihre Welt eintauchen.',
        },
      },
      {
        title: { fr: 'Signalétique & systèmes d’exposition', en: 'Signage & display systems', ar: 'اللافتات وأنظمة العرض', de: 'Beschilderung & Displaysysteme' },
        desc: {
          fr: 'Nous collaborons avec les meilleurs partenaires pour vous offrir la meilleure solution d’exposition pour votre événement ou votre entreprise.',
          en: 'We work with the best partners to give you the right display solution for your event or business.',
          ar: 'نتعاون مع أفضل الشركاء لنقدم لك أنسب حل عرض لفعاليتك أو مؤسستك.',
          de: 'Wir arbeiten mit den besten Partnern, um Ihnen die passende Displaylösung für Ihr Event oder Unternehmen zu bieten.',
        },
      },
      {
        title: { fr: 'Aménagement de stands', en: 'Trade-show stands', ar: 'تجهيز الأجنحة', de: 'Messestandbau' },
        desc: {
          fr: 'Notre expertise multi-matériaux vous accompagne dans la conception, la fabrication et l’installation de votre stand, à l’image de votre identité.',
          en: 'Our multi-material expertise takes your stand from design to fabrication and installation, true to your identity.',
          ar: 'ترافقك خبرتنا متعددة المواد في تصميم جناحك وتصنيعه وتركيبه بما يعكس هويتك.',
          de: 'Unsere Multi-Material-Expertise begleitet Ihren Stand von der Konzeption über die Fertigung bis zur Montage – ganz im Sinne Ihrer Identität.',
        },
      },
      {
        title: { fr: 'Branding intérieur & extérieur', en: 'Interior & exterior branding', ar: 'الهوية الداخلية والخارجية', de: 'Innen- & Außenbranding' },
        desc: {
          fr: 'Aménagement, décoration ou rebranding des locaux de votre entreprise.',
          en: 'Layout, decoration or rebranding of your business premises.',
          ar: 'تهيئة مقرات مؤسستك أو تزيينها أو إعادة تصميم هويتها.',
          de: 'Gestaltung, Dekoration oder Rebranding Ihrer Geschäftsräume.',
        },
      },
      {
        title: { fr: 'Cadeaux d’entreprise & goodies', en: 'Corporate gifts & goodies', ar: 'هدايا الشركات والمواد الترويجية', de: 'Firmengeschenke & Goodies' },
        desc: {
          fr: 'Des goodies uniques et de qualité, personnalisés avec votre logo, pour renforcer votre visibilité et fidéliser vos clients.',
          en: 'Unique, quality goodies personalised with your logo to boost visibility and build loyalty.',
          ar: 'هدايا ترويجية فريدة وعالية الجودة تحمل شعارك، لتعزيز حضورك وكسب ولاء عملائك.',
          de: 'Einzigartige, hochwertige Goodies mit Ihrem Logo – für mehr Sichtbarkeit und Kundenbindung.',
        },
      },
      {
        title: { fr: 'Organisation d’événements', en: 'Event organisation', ar: 'تنظيم الفعاليات', de: 'Eventorganisation' },
        desc: {
          fr: 'Planification, coordination et exécution complètes pour des expériences inoubliables.',
          en: 'End-to-end planning, coordination and execution for unforgettable experiences.',
          ar: 'تخطيط وتنسيق وتنفيذ متكامل لتجارب لا تُنسى.',
          de: 'Planung, Koordination und Umsetzung aus einer Hand – für unvergessliche Erlebnisse.',
        },
      },
    ],
  },
  {
    key: 'strategy',
    anchor: 'strategy',
    index: '03',
    accent: 'blue',
    dark: true,
    art: 'strategy',
    name: {
      fr: 'Stratégie de Marque & Conseil',
      en: 'Brand Strategy & Consulting',
      ar: 'استراتيجية العلامة والاستشارات',
      de: 'Markenstrategie & Beratung',
    },
    short: {
      fr: 'Positionnement, planification stratégique, conseil',
      en: 'Positioning, strategic planning, consulting',
      ar: 'التموضع، التخطيط الاستراتيجي، الاستشارات',
      de: 'Positionierung, strategische Planung, Beratung',
    },
    tagline: {
      fr: 'Le point de départ de chaque projet.',
      en: 'Where every project begins.',
      ar: 'نقطة انطلاق كل مشروع.',
      de: 'Hier beginnt jedes Projekt.',
    },
    intro: {
      fr: 'Positionnement, planification stratégique, conseil en communication : c’est ici que tout commence. Nous posons des fondations solides avant de passer à la création.',
      en: 'Positioning, strategic planning, communication consulting: this is where it all starts. We lay solid foundations before moving to creation.',
      ar: 'التموضع، التخطيط الاستراتيجي، الاستشارات في التواصل: من هنا يبدأ كل شيء. نضع أسسًا متينة قبل الانتقال إلى الإبداع.',
      de: 'Positionierung, strategische Planung, Kommunikationsberatung: Hier beginnt alles. Wir legen ein solides Fundament, bevor wir kreativ werden.',
    },
    services: [
      {
        title: { fr: 'Positionnement de marque', en: 'Brand positioning', ar: 'تموضع العلامة', de: 'Markenpositionierung' },
        desc: {
          fr: 'Définir une place unique et durable sur votre marché.',
          en: 'Defining a unique, lasting place in your market.',
          ar: 'تحديد مكانة فريدة ودائمة في سوقك.',
          de: 'Eine einzigartige, dauerhafte Position in Ihrem Markt definieren.',
        },
      },
      {
        title: { fr: 'Planification stratégique', en: 'Strategic planning', ar: 'التخطيط الاستراتيجي', de: 'Strategische Planung' },
        desc: {
          fr: 'Des plans d’action clairs, mesurables et alignés sur vos objectifs.',
          en: 'Clear, measurable action plans aligned with your goals.',
          ar: 'خطط عمل واضحة وقابلة للقياس ومتوافقة مع أهدافك.',
          de: 'Klare, messbare Maßnahmenpläne im Einklang mit Ihren Zielen.',
        },
      },
      {
        title: { fr: 'Conseil en communication', en: 'Communication consulting', ar: 'الاستشارة في التواصل', de: 'Kommunikationsberatung' },
        desc: {
          fr: 'Un regard expert pour guider chaque décision de communication.',
          en: 'An expert eye to guide every communication decision.',
          ar: 'نظرة خبيرة توجّه كل قرار تواصلي.',
          de: 'Ein Expertenblick für jede Kommunikationsentscheidung.',
        },
      },
      {
        title: { fr: 'Audit de marque', en: 'Brand audit', ar: 'تدقيق العلامة', de: 'Markenaudit' },
        desc: {
          fr: 'Analyser l’existant pour révéler les vrais leviers de croissance.',
          en: 'Analysing what exists to reveal the real growth levers.',
          ar: 'تحليل الوضع القائم لكشف روافع النمو الحقيقية.',
          de: 'Den Ist-Zustand analysieren, um echte Wachstumshebel aufzudecken.',
        },
      },
    ],
  },
  {
    key: 'design',
    anchor: 'design',
    index: '04',
    accent: 'magenta',
    dark: false,
    art: 'design',
    name: {
      fr: 'Design Créatif & Identité Visuelle',
      en: 'Creative Design & Visual Identity',
      ar: 'التصميم الإبداعي والهوية البصرية',
      de: 'Kreatives Design & Visuelle Identität',
    },
    short: {
      fr: 'Logo, charte graphique, supports print & écran',
      en: 'Logos, brand guidelines, print & screen media',
      ar: 'الشعارات، الدلائل البصرية، مواد الطباعة والشاشة',
      de: 'Logos, Markenrichtlinien, Print- & Screen-Medien',
    },
    tagline: {
      fr: 'Une communication visuelle percutante.',
      en: 'Visual communication that hits home.',
      ar: 'تواصل بصري مؤثر.',
      de: 'Visuelle Kommunikation mit Wirkung.',
    },
    intro: {
      fr: 'Des services de conception graphique pour une communication visuelle percutante. Nous créons des supports de communication adaptés à l’affichage sur écran ou à l’impression.',
      en: 'Graphic design services for impactful visual communication. We create communication materials made for screens or for print.',
      ar: 'خدمات تصميم جرافيكي لتواصل بصري مؤثر. نصمّم مواد تواصل مهيأة للعرض على الشاشة أو للطباعة.',
      de: 'Grafikdesign für wirkungsvolle visuelle Kommunikation. Wir gestalten Kommunikationsmittel für Bildschirm oder Druck.',
    },
    services: [
      {
        title: { fr: 'Conception graphique', en: 'Graphic design', ar: 'التصميم الجرافيكي', de: 'Grafikdesign' },
        desc: {
          fr: 'Des créations sur mesure, pensées pour marquer les esprits.',
          en: 'Tailor-made creations designed to stick in the mind.',
          ar: 'تصاميم مخصصة صُممت لتبقى في الذاكرة.',
          de: 'Maßgeschneiderte Gestaltung, die im Gedächtnis bleibt.',
        },
      },
      {
        title: { fr: 'Identité visuelle', en: 'Visual identity', ar: 'الهوية البصرية', de: 'Visuelle Identität' },
        desc: {
          fr: 'Logo, charte graphique, systèmes visuels complets et cohérents.',
          en: 'Logos, brand guidelines and complete, coherent visual systems.',
          ar: 'شعار، دليل هوية، وأنظمة بصرية متكاملة ومتناسقة.',
          de: 'Logo, Styleguide und vollständige, stimmige visuelle Systeme.',
        },
      },
      {
        title: { fr: 'Supports print & écran', en: 'Print & screen media', ar: 'مواد الطباعة والشاشة', de: 'Print- & Screen-Medien' },
        desc: {
          fr: 'Des créations adaptées à tous les formats de diffusion.',
          en: 'Creative adapted to every distribution format.',
          ar: 'تصاميم ملائمة لكل صيغ النشر.',
          de: 'Gestaltung für jedes Ausspielformat.',
        },
      },
      {
        title: { fr: 'Direction artistique', en: 'Art direction', ar: 'الإدارة الفنية', de: 'Art Direction' },
        desc: {
          fr: 'Une vision créative forte, du concept à l’exécution.',
          en: 'A strong creative vision, from concept to execution.',
          ar: 'رؤية إبداعية قوية من الفكرة إلى التنفيذ.',
          de: 'Eine starke kreative Vision – vom Konzept bis zur Umsetzung.',
        },
      },
    ],
  },
  {
    key: 'digital',
    anchor: 'digital',
    index: '05',
    accent: 'blue',
    dark: false,
    art: 'digital',
    name: {
      fr: 'Marketing Digital & Croissance',
      en: 'Digital Marketing & Growth',
      ar: 'التسويق الرقمي والنمو',
      de: 'Digital Marketing & Wachstum',
    },
    short: {
      fr: 'Stratégie digitale, campagnes, social media',
      en: 'Digital strategy, campaigns, social media',
      ar: 'الاستراتيجية الرقمية، الحملات، وسائل التواصل',
      de: 'Digitalstrategie, Kampagnen, Social Media',
    },
    tagline: {
      fr: 'Des campagnes qui performent.',
      en: 'Campaigns that perform.',
      ar: 'حملات تحقق النتائج.',
      de: 'Kampagnen, die performen.',
    },
    intro: {
      fr: 'Stratégie digitale, gestion de campagnes et marketing orienté croissance : nous transformons vos objectifs business en résultats mesurables.',
      en: 'Digital strategy, campaign management and growth marketing: we turn your business goals into measurable results.',
      ar: 'استراتيجية رقمية، إدارة الحملات وتسويق موجّه للنمو: نحوّل أهدافك التجارية إلى نتائج قابلة للقياس.',
      de: 'Digitalstrategie, Kampagnenmanagement und Growth Marketing: Wir machen aus Geschäftszielen messbare Ergebnisse.',
    },
    services: [
      {
        title: { fr: 'Stratégie digitale', en: 'Digital strategy', ar: 'الاستراتيجية الرقمية', de: 'Digitalstrategie' },
        desc: {
          fr: 'Une feuille de route digitale claire et orientée résultats.',
          en: 'A clear, results-driven digital roadmap.',
          ar: 'خارطة طريق رقمية واضحة وموجهة نحو النتائج.',
          de: 'Eine klare, ergebnisorientierte digitale Roadmap.',
        },
      },
      {
        title: { fr: 'Gestion de campagnes', en: 'Campaign management', ar: 'إدارة الحملات', de: 'Kampagnenmanagement' },
        desc: {
          fr: 'Pilotage et optimisation de vos campagnes publicitaires.',
          en: 'Running and optimising your advertising campaigns.',
          ar: 'قيادة حملاتك الإعلانية وتحسينها.',
          de: 'Steuerung und Optimierung Ihrer Werbekampagnen.',
        },
      },
      {
        title: { fr: 'Social media management', en: 'Social media management', ar: 'إدارة وسائل التواصل الاجتماعي', de: 'Social-Media-Management' },
        desc: {
          fr: 'Animation et développement de votre présence sur les réseaux.',
          en: 'Growing and animating your presence on social networks.',
          ar: 'تنشيط حضورك على الشبكات الاجتماعية وتطويره.',
          de: 'Pflege und Ausbau Ihrer Präsenz in sozialen Netzwerken.',
        },
      },
      {
        title: { fr: 'Growth marketing', en: 'Growth marketing', ar: 'تسويق النمو', de: 'Growth Marketing' },
        desc: {
          fr: 'Des leviers d’acquisition activés pour accélérer votre croissance.',
          en: 'Acquisition levers activated to speed up your growth.',
          ar: 'تفعيل روافع الاستقطاب لتسريع نموك.',
          de: 'Akquisehebel, die Ihr Wachstum beschleunigen.',
        },
      },
    ],
  },
  {
    key: 'web',
    anchor: 'web',
    index: '06',
    accent: 'magenta',
    dark: true,
    art: 'web',
    name: {
      fr: 'Web & Expérience Digitale',
      en: 'Web & Digital Experience',
      ar: 'الويب والتجربة الرقمية',
      de: 'Web & Digitale Erlebnisse',
    },
    short: {
      fr: 'Sites responsive, UX/UI, développement',
      en: 'Responsive websites, UX/UI, development',
      ar: 'مواقع متجاوبة، تجربة وواجهة المستخدم، تطوير',
      de: 'Responsive Websites, UX/UI, Entwicklung',
    },
    tagline: {
      fr: 'Une navigation fluide, sur tous les appareils.',
      en: 'Smooth browsing on every device.',
      ar: 'تصفح سلس على كل الأجهزة.',
      de: 'Flüssige Navigation auf jedem Gerät.',
    },
    intro: {
      fr: 'Optimisez l’expérience de vos utilisateurs avec des sites web responsive, offrant une navigation fluide sur tous les appareils.',
      en: 'Optimise your users’ experience with responsive websites that browse smoothly on every device.',
      ar: 'حسّن تجربة مستخدميك بمواقع ويب متجاوبة توفر تصفحًا سلسًا على جميع الأجهزة.',
      de: 'Optimieren Sie das Nutzererlebnis mit responsiven Websites, die auf allen Geräten flüssig funktionieren.',
    },
    services: [
      {
        title: { fr: 'Sites web responsive', en: 'Responsive websites', ar: 'مواقع ويب متجاوبة', de: 'Responsive Websites' },
        desc: {
          fr: 'Des sites rapides et élégants, parfaits sur mobile comme sur desktop.',
          en: 'Fast, elegant websites, perfect on mobile and desktop.',
          ar: 'مواقع سريعة وأنيقة، مثالية على الهاتف والحاسوب.',
          de: 'Schnelle, elegante Websites – perfekt auf Smartphone und Desktop.',
        },
      },
      {
        title: { fr: 'Design UX / UI', en: 'UX / UI design', ar: 'تصميم تجربة وواجهة المستخدم', de: 'UX- / UI-Design' },
        desc: {
          fr: 'Des interfaces pensées pour vos utilisateurs avant tout.',
          en: 'Interfaces designed around your users first.',
          ar: 'واجهات مصممة حول مستخدميك أولًا.',
          de: 'Oberflächen, die zuerst an Ihre Nutzer denken.',
        },
      },
      {
        title: { fr: 'Développement web', en: 'Web development', ar: 'تطوير الويب', de: 'Webentwicklung' },
        desc: {
          fr: 'Des réalisations techniques robustes et évolutives.',
          en: 'Robust, scalable technical builds.',
          ar: 'إنجازات تقنية متينة وقابلة للتطور.',
          de: 'Robuste, skalierbare technische Umsetzung.',
        },
      },
      {
        title: { fr: 'Maintenance & évolution', en: 'Maintenance & evolution', ar: 'الصيانة والتطوير', de: 'Wartung & Weiterentwicklung' },
        desc: {
          fr: 'Un accompagnement durable pour faire grandir votre plateforme.',
          en: 'Long-term support to help your platform grow.',
          ar: 'مرافقة مستدامة لتنمية منصتك.',
          de: 'Langfristige Begleitung für das Wachstum Ihrer Plattform.',
        },
      },
    ],
  },
  {
    key: 'content',
    anchor: 'content',
    index: '07',
    accent: 'yellow',
    dark: true,
    art: 'content',
    name: {
      fr: 'Contenu & Production Média',
      en: 'Content & Media Production',
      ar: 'المحتوى وإنتاج الوسائط',
      de: 'Content & Medienproduktion',
    },
    short: {
      fr: 'Contenu réseaux sociaux, vidéo, motion design',
      en: 'Social content, video, motion design',
      ar: 'محتوى التواصل الاجتماعي، فيديو، موشن ديزاين',
      de: 'Social Content, Video, Motion Design',
    },
    tagline: {
      fr: 'Attirez, engagez, inspirez.',
      en: 'Attract, engage, inspire.',
      ar: 'اجذب، أشرك، ألهم.',
      de: 'Anziehen, begeistern, inspirieren.',
    },
    intro: {
      fr: 'Créez un impact visuel instantané avec notre service de création de contenu pour les réseaux sociaux. Attirez, engagez et inspirez votre audience.',
      en: 'Create instant visual impact with our social media content service. Attract, engage and inspire your audience.',
      ar: 'أحدث تأثيرًا بصريًا فوريًا مع خدمتنا لإنشاء محتوى وسائل التواصل الاجتماعي. اجذب جمهورك وأشركه وألهمه.',
      de: 'Sofortige visuelle Wirkung mit unserem Content-Service für Social Media. Ziehen Sie Ihr Publikum an, begeistern und inspirieren Sie es.',
    },
    services: [
      {
        title: { fr: 'Contenu réseaux sociaux', en: 'Social media content', ar: 'محتوى وسائل التواصل', de: 'Social-Media-Content' },
        desc: {
          fr: 'Des visuels qui arrêtent le scroll et engagent votre communauté.',
          en: 'Visuals that stop the scroll and engage your community.',
          ar: 'مرئيات توقف التمرير وتشرك مجتمعك.',
          de: 'Visuals, die den Scroll stoppen und Ihre Community begeistern.',
        },
      },
      {
        title: { fr: 'Production vidéo', en: 'Video production', ar: 'إنتاج الفيديو', de: 'Videoproduktion' },
        desc: {
          fr: 'Tournage, interviews et montage au service de votre image.',
          en: 'Filming, interviews and editing that serve your image.',
          ar: 'تصوير ومقابلات ومونتاج في خدمة صورتك.',
          de: 'Dreh, Interviews und Schnitt im Dienst Ihres Images.',
        },
      },
      {
        title: { fr: 'Motion design', en: 'Motion design', ar: 'التصميم المتحرك', de: 'Motion Design' },
        desc: {
          fr: 'Des contenus animés qui donnent vie à vos messages, jusqu’aux écrans LED.',
          en: 'Animated content that brings your messages to life, right up to LED screens.',
          ar: 'محتوى متحرك يبث الحياة في رسائلك، حتى على شاشات LED.',
          de: 'Animierte Inhalte, die Ihre Botschaften lebendig machen – bis auf LED-Wände.',
        },
      },
      {
        title: { fr: 'Campagnes créatives', en: 'Creative campaigns', ar: 'حملات إبداعية', de: 'Kreativkampagnen' },
        desc: {
          fr: 'Des concepts de campagne complets, du visuel au message.',
          en: 'Complete campaign concepts, from visuals to message.',
          ar: 'مفاهيم حملات متكاملة من المرئيات إلى الرسالة.',
          de: 'Vollständige Kampagnenkonzepte – vom Visual bis zur Botschaft.',
        },
      },
    ],
  },
  {
    key: 'fitout',
    anchor: 'fitout',
    index: '08',
    accent: 'blue',
    dark: false,
    art: 'fitout',
    name: {
      fr: 'Aménagement Intérieur & Extérieur',
      en: 'Interior & Exterior Fit-out',
      ar: 'التهيئة الداخلية والخارجية',
      de: 'Innen- & Außenausbau',
    },
    short: {
      fr: 'Bureaux, accueils, showrooms, façades, agencement sur mesure',
      en: 'Offices, receptions, showrooms, façades, custom joinery',
      ar: 'مكاتب، استقبال، صالات عرض، واجهات، تجهيز حسب الطلب',
      de: 'Büros, Empfang, Showrooms, Fassaden, Einbauten nach Maß',
    },
    tagline: {
      fr: 'Des espaces à l’image de votre marque.',
      en: 'Spaces that look like your brand.',
      ar: 'فضاءات على صورة علامتك.',
      de: 'Räume, die Ihre Marke zeigen.',
    },
    intro: {
      fr: 'Accueil, bureaux, showroom, boutique ou façade : nous concevons et coordonnons l’aménagement de vos espaces pour qu’ils portent votre identité, du plan à la pose, avec un seul interlocuteur.',
      en: 'Reception, offices, showroom, shop or façade: we design and coordinate the fit-out of your spaces so they carry your identity, from plan to installation, with a single point of contact.',
      ar: 'استقبال، مكاتب، صالة عرض، محل أو واجهة: نصمّم وننسّق تهيئة فضاءاتكم لتحمل هويتكم، من المخطط إلى التركيب، مع محاور واحد.',
      de: 'Empfang, Büros, Showroom, Geschäft oder Fassade: Wir planen und koordinieren den Ausbau Ihrer Räume, damit sie Ihre Identität tragen, vom Plan bis zur Montage, mit einem einzigen Ansprechpartner.',
    },
    services: [
      {
        title: { fr: 'Aménagement intérieur', en: 'Interior fit-out', ar: 'التهيئة الداخلية', de: 'Innenausbau' },
        desc: {
          fr: 'Bureaux, accueils, showrooms et boutiques pensés autour de votre marque.',
          en: 'Offices, receptions, showrooms and shops designed around your brand.',
          ar: 'مكاتب، فضاءات استقبال، صالات عرض ومحلات مصمّمة حول علامتك.',
          de: 'Büros, Empfangsbereiche, Showrooms und Geschäfte rund um Ihre Marke gestaltet.',
        },
      },
      {
        title: { fr: 'Aménagement extérieur & façades', en: 'Exterior & façade fit-out', ar: 'التهيئة الخارجية والواجهات', de: 'Außenbereich & Fassaden' },
        desc: {
          fr: 'Façades, entrées et abords qui annoncent votre marque dès la rue.',
          en: 'Façades, entrances and surroundings that announce your brand from the street.',
          ar: 'واجهات ومداخل ومحيط يعلن عن علامتك من الشارع.',
          de: 'Fassaden, Eingänge und Außenbereiche, die Ihre Marke schon von der Straße zeigen.',
        },
      },
      {
        title: { fr: 'Agencement & mobilier sur mesure', en: 'Custom joinery & furniture', ar: 'تجهيز وأثاث حسب الطلب', de: 'Einbauten & Möbel nach Maß' },
        desc: {
          fr: 'Comptoirs, présentoirs, cloisons et rangements aux couleurs de votre identité.',
          en: 'Counters, displays, partitions and storage in your brand colours.',
          ar: 'كاونترات، وسائل عرض، فواصل وخزائن بألوان هويتك.',
          de: 'Theken, Displays, Trennwände und Stauraum in Ihren Markenfarben.',
        },
      },
      {
        title: { fr: 'Branding d’espace', en: 'Space branding', ar: 'تخصيص الفضاءات بالهوية', de: 'Raumbranding' },
        desc: {
          fr: 'Murs, vitrages et parcours habillés pour raconter votre marque sur place.',
          en: 'Walls, glazing and routes dressed to tell your brand story on site.',
          ar: 'جدران وزجاج ومسارات مكسوّة لتروي قصة علامتك في المكان.',
          de: 'Wände, Verglasungen und Wege, die Ihre Marke vor Ort erzählen.',
        },
      },
      {
        title: { fr: 'Coordination & pose', en: 'Coordination & installation', ar: 'التنسيق والتركيب', de: 'Koordination & Montage' },
        desc: {
          fr: 'Planning, suivi des corps de métier et installation, avec un seul interlocuteur.',
          en: 'Scheduling, trade coordination and installation, with one point of contact.',
          ar: 'التخطيط، متابعة الحِرف المختلفة والتركيب، مع محاور واحد.',
          de: 'Planung, Koordination der Gewerke und Montage, mit einem Ansprechpartner.',
        },
      },
    ],
  },
  {
    key: 'security',
    anchor: 'security',
    index: '09',
    accent: 'ink',
    dark: true,
    art: 'security',
    name: {
      fr: 'Sécurité & Vidéosurveillance',
      en: 'Security & CCTV',
      ar: 'الأمن والمراقبة بالفيديو',
      de: 'Sicherheit & Videoüberwachung',
    },
    short: {
      fr: 'Installation de caméras, étude, signalétique, suivi',
      en: 'Camera installation, site survey, signage, follow-up',
      ar: 'تركيب الكاميرات، الدراسة، اللافتات، المتابعة',
      de: 'Kamerainstallation, Begehung, Beschilderung, Betreuung',
    },
    tagline: {
      fr: 'Voir, protéger, rassurer.',
      en: 'See, protect, reassure.',
      ar: 'رؤية، حماية، طمأنينة.',
      de: 'Sehen, schützen, beruhigen.',
    },
    intro: {
      fr: 'Bureaux, commerces, entrepôts, chantiers : nous installons des systèmes de vidéosurveillance adaptés à vos lieux, de l’étude au réglage, avec la signalétique qui va avec.',
      en: 'Offices, shops, warehouses, building sites: we install CCTV systems suited to your premises, from the site survey to final set-up, together with the matching signage.',
      ar: 'مكاتب، محلات، مستودعات، ورشات: نركّب أنظمة مراقبة بالفيديو تناسب أماكنكم، من الدراسة إلى الضبط النهائي، مع اللافتات المرافقة.',
      de: 'Büros, Geschäfte, Lager, Baustellen: Wir installieren Videoüberwachung passend zu Ihren Räumen, von der Begehung bis zur Einrichtung, samt passender Beschilderung.',
    },
    services: [
      {
        title: { fr: 'Étude & conseil', en: 'Site survey & advice', ar: 'الدراسة والاستشارة', de: 'Begehung & Beratung' },
        desc: {
          fr: 'Visite des lieux et choix des emplacements et du matériel adaptés.',
          en: 'A visit of the premises to choose the right camera positions and equipment.',
          ar: 'زيارة المكان واختيار مواقع الكاميرات والعتاد المناسب.',
          de: 'Besichtigung vor Ort und Wahl der passenden Kamerapositionen und Geräte.',
        },
      },
      {
        title: { fr: 'Installation de caméras', en: 'Camera installation', ar: 'تركيب الكاميرات', de: 'Kamerainstallation' },
        desc: {
          fr: 'Pose des caméras, câblage, enregistreur et réglage des angles.',
          en: 'Camera mounting, cabling, recorder set-up and angle adjustment.',
          ar: 'تثبيت الكاميرات، التوصيل، جهاز التسجيل وضبط الزوايا.',
          de: 'Montage der Kameras, Verkabelung, Rekorder und Ausrichtung.',
        },
      },
      {
        title: { fr: 'Accès aux images & cadre légal', en: 'Access to footage & legal framework', ar: 'الوصول إلى التسجيلات والإطار القانوني', de: 'Zugriff auf Aufnahmen & Rechtsrahmen' },
        desc: {
          fr: 'Accès réservé à la personne désignée, et rappel des démarches : autorisation, information des salariés, lieux interdits.',
          en: 'Access limited to the designated person, plus a reminder of the steps: authorisation, informing staff, prohibited areas.',
          ar: 'وصول مقتصر على الشخص المعيَّن، مع التذكير بالإجراءات: الترخيص، إعلام العمال، الأماكن الممنوعة.',
          de: 'Zugriff nur für die benannte Person, dazu ein Überblick über die Schritte: Genehmigung, Information der Mitarbeitenden, verbotene Bereiche.',
        },
      },
      {
        title: { fr: 'Signalétique de vidéosurveillance', en: 'CCTV signage', ar: 'لافتات المراقبة بالفيديو', de: 'Hinweisschilder Videoüberwachung' },
        desc: {
          fr: 'Panneaux d’information et pastilles caméra, conçus et imprimés par nos soins.',
          en: 'Information signs and camera stickers, designed and printed by us.',
          ar: 'لوحات إعلامية وملصقات كاميرا، نصمّمها ونطبعها بأنفسنا.',
          de: 'Hinweistafeln und Kamera-Aufkleber, von uns gestaltet und gedruckt.',
        },
      },
      {
        title: { fr: 'Maintenance & suivi', en: 'Maintenance & follow-up', ar: 'الصيانة والمتابعة', de: 'Wartung & Betreuung' },
        desc: {
          fr: 'Vérifications, ajustements et extensions quand vos besoins évoluent.',
          en: 'Checks, adjustments and extensions as your needs change.',
          ar: 'فحوصات، تعديلات وتوسعات كلما تطورت احتياجاتكم.',
          de: 'Prüfungen, Anpassungen und Erweiterungen, wenn sich Ihr Bedarf ändert.',
        },
      },
    ],
  },
];

export const ACCENT_HEX: Record<Accent, string> = {
  blue: '#009FE3',
  yellow: '#FFED00',
  magenta: '#E5007D',
  // The charter's black service line; shown as paper white on the site's dark pages.
  ink: '#F2F0EB',
};

/** Text colour that reads on each accent (charter: never white on yellow). */
export const ACCENT_ON: Record<Accent, string> = { blue: '#FFFFFF', yellow: '#1D1D1B', magenta: '#FFFFFF', ink: '#1D1D1B' };

export function nicheByKey(key: string): NicheData | undefined {
  return NICHE_DATA.find((n) => n.key === key);
}
