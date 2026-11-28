import type { Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

/**
 * Key service pages (decisions doc §4b) — only services already in the catalog.
 * Each page: lead, what we offer, proof strip (from work.ts), FAQ, quote CTA.
 */
type L = Record<Lang, string>;
const l = (fr: string, en: string, ar: string, de: string): L => ({ fr, en, ar, de });

export type ServiceKey =
  | 'grand-format'
  | 'offset-numerique'
  | 'serigraphie'
  | 'dtf'
  | 'dtf-uv'
  | 'affichage-exterieur'
  | 'stands'
  | 'plv'
  | 'signaletique'
  | 'branding-espaces'
  | 'goodies'
  | 'organisation-evenements'
  | 'identite-visuelle'
  | 'conception-graphique'
  | 'social-media'
  | 'sites-web'
  | 'production-video'
  | 'motion-design';

export interface ServiceData {
  key: ServiceKey;
  niche: NicheKey;
  slug: L;
  title: L;
  lead: L;
  offer: L[];
  faq: { q: L; a: L }[];
  /** Hero visual: a project photo or video loop (work slug + media src). */
  hero?: { slug: string; src: string; kind: 'img' | 'video' };
  /** Extra field photos (public/work/field/), shown as a "Sur le terrain" strip. */
  gallery?: { src: string; alt: L }[];
}

const F = (src: string, fr: string, en: string, ar: string, de: string) => ({ src, alt: l(fr, en, ar, de) });

export const SERVICES: ServiceData[] = [
  // ───────── 01 Print ─────────
  {
    key: 'grand-format',
    niche: 'print',
    slug: l('impression-grand-format', 'large-format-printing', 'large-format', 'grossformatdruck'),
    title: l('Impression grand format & bâche', 'Large-format & banner printing', 'الطباعة كبيرة الحجم واللافتات', 'Großformat- & Bannerdruck'),
    lead: l(
      'Bâches, photowalls, panneaux et habillage d’espaces : nous réalisons vos grands formats et assurons la pose en Algérie, ou l’expédition à l’étranger.',
      'Banners, photo walls, panels and space wrapping: we produce your large formats and handle installation in Algeria, or shipping abroad.',
      'لافتات، جدران صور، ألواح وتكسية المساحات: ننجز مطبوعاتك الكبيرة ونتكفّل بالتركيب في الجزائر أو بالشحن إلى الخارج.',
      'Banner, Fotowände, Paneele und Raumgestaltung: Wir realisieren Ihre Großformate und übernehmen die Montage in Algerien oder den Versand ins Ausland.',
    ),
    offer: [
      l('Bâches et banderoles', 'Banners and streamers', 'لافتات وأشرطة', 'Banner und Spannbänder'),
      l('Photowalls et fonds de scène', 'Photo walls and stage backdrops', 'جدران صور وخلفيات منصات', 'Fotowände und Bühnenhintergründe'),
      l('Autocollant, one way vision, découpe', 'Stickers, one-way vision, cut vinyl', 'ملصقات، رؤية أحادية، قص الفينيل', 'Aufkleber, One-Way-Vision, Folienschnitt'),
      l('Pose et habillage sur site', 'On-site installation and wrapping', 'التركيب والتكسية في الموقع', 'Montage und Gestaltung vor Ort'),
    ],
    faq: [
      { q: l('Pouvez-vous livrer en urgence ?', 'Can you deliver urgently?', 'هل يمكنكم التسليم بشكل مستعجل؟', 'Können Sie dringend liefern?'), a: l('Oui, selon le volume. Pour Astoria, les murs du stand ont été habillés en moins de 12 heures.', 'Yes, depending on volume. For Astoria, the stand walls were dressed in under 12 hours.', 'نعم، حسب الحجم. بالنسبة لـ Astoria، كُسيت جدران الجناح في أقل من 12 ساعة.', 'Ja, je nach Umfang. Für Astoria wurden die Standwände in unter 12 Stunden gestaltet.') },
      { q: l('Livrez-vous hors d’Algérie ?', 'Do you deliver outside Algeria?', 'هل توصلون خارج الجزائر؟', 'Liefern Sie ins Ausland?'), a: l('Oui. Le photowall de la Jugendsession de Schwyz (Suisse) a été imprimé à Alger et expédié en rouleaux.', 'Yes. The photo wall for the Jugendsession in Schwyz (Switzerland) was printed in Algiers and shipped in rolls.', 'نعم. طُبع جدار صور Jugendsession في شفيتس (سويسرا) في الجزائر وشُحن في لفائف.', 'Ja. Die Fotowand der Jugendsession in Schwyz (Schweiz) wurde in Algier gedruckt und gerollt versandt.') },
    ],
    hero: { slug: 'yupa-jugendsession-schwyz', src: 'backdrop-group', kind: 'img' },
    gallery: [
      F('banner-print', 'Impression d’une banderole grand format', 'Printing a large-format banner', 'طباعة لافتة كبيرة الحجم', 'Druck eines Großformat-Banners'),
      F('stickers-plotter', 'Autocollants découpés au plotter pour un client', 'Plotter-cut stickers for a client', 'ملصقات مقصوصة بالبلوتر لأحد العملاء', 'Plotter-geschnittene Aufkleber für einen Kunden'),
      F('dhl-poster', 'Affiche grand format DHL', 'DHL large-format poster', 'ملصق كبير الحجم لـ DHL', 'DHL-Großformatplakat'),
    ],
  },
  {
    key: 'offset-numerique',
    niche: 'print',
    slug: l('impression-offset-numerique', 'offset-digital-printing', 'offset-digital', 'offset-digitaldruck'),
    title: l('Impression offset & numérique', 'Offset & digital printing', 'الطباعة الأوفست والرقمية', 'Offset- & Digitaldruck'),
    lead: l(
      'Flyers, cartes, programmes, magazines et packaging : le bon procédé pour chaque quantité, avec contrôle de la prépresse.',
      'Flyers, cards, programmes, magazines and packaging: the right process for every quantity, with pre-press checks.',
      'مطويات، بطاقات، برامج، مجلات وتغليف: التقنية المناسبة لكل كمية، مع مراقبة ما قبل الطباعة.',
      'Flyer, Karten, Programme, Magazine und Verpackungen: das richtige Verfahren für jede Auflage, mit geprüfter Druckvorstufe.',
    ),
    offer: [
      l('Flyers, dépliants, cartes de visite', 'Flyers, leaflets, business cards', 'مطويات، منشورات، بطاقات زيارة', 'Flyer, Faltblätter, Visitenkarten'),
      l('Programmes et supports d’événement', 'Programmes and event materials', 'برامج ومطبوعات الفعاليات', 'Programme und Eventdrucksachen'),
      l('Packaging et étuis (découpe plotter)', 'Packaging and boxes (plotter cutting)', 'تغليف وعلب (قص بالبلوتر)', 'Verpackungen und Schachteln (Plotterschnitt)'),
      l('Prépresse : vérification et ajustement des fichiers', 'Pre-press: file checks and adjustments', 'ما قبل الطباعة: فحص الملفات وتعديلها', 'Druckvorstufe: Dateiprüfung und Anpassung'),
    ],
    faq: [
      { q: l('Pouvez-vous imprimer à partir de mon fichier ?', 'Can you print from my own file?', 'هل يمكنكم الطباعة من ملفي؟', 'Können Sie meine Datei drucken?'), a: l('Oui. Nous vérifions et ajustons le fichier avant impression, comme pour les étuis « 365 » de Salvino Beauty.', 'Yes. We check and adjust the file before printing, as we did for Salvino Beauty’s “365” boxes.', 'نعم. نفحص الملف ونعدّله قبل الطباعة، كما فعلنا مع علب «365» لـ Salvino Beauty.', 'Ja. Wir prüfen und passen die Datei vor dem Druck an, wie bei den „365“-Schachteln von Salvino Beauty.') },
      { q: l('Faites-vous aussi le design ?', 'Do you also do the design?', 'هل تقومون بالتصميم أيضًا؟', 'Gestalten Sie auch?'), a: l('Oui, si vous le souhaitez : nous concevons et imprimons, comme pour le kit complet d’AMK Onglerie.', 'Yes, if you wish: we design and print, as for AMK Onglerie’s complete kit.', 'نعم، إن رغبت: نصمّم ونطبع، كما في مجموعة AMK Onglerie الكاملة.', 'Ja, auf Wunsch gestalten und drucken wir, wie beim kompletten Kit von AMK Onglerie.') },
    ],
    hero: { slug: 'amk-onglerie', src: 'flatlay', kind: 'img' },
    gallery: [
      F('sheout-thank-you-cards', 'Cartes de remerciement SheOut (conception et impression)', 'SheOut thank-you cards (design and print)', 'بطاقات شكر SheOut (تصميم وطباعة)', 'SheOut-Dankeskarten (Gestaltung und Druck)'),
      F('sheout-friends-cards', 'Cartes de parrainage SheOut', 'SheOut refer-a-friend cards', 'بطاقات إحالة SheOut', 'SheOut-Empfehlungskarten'),
      F('m-designs-business-card', 'Cartes de visite MSL Designs', 'MSL Designs business cards', 'بطاقات أعمال MSL Designs', 'Visitenkarten MSL Designs'),
    ],
  },
  {
    key: 'serigraphie',
    niche: 'print',
    slug: l('serigraphie', 'screen-printing', 'screen-printing', 'siebdruck'),
    title: l('Sérigraphie', 'Screen printing', 'الطباعة بالشاشة الحريرية', 'Siebdruck'),
    lead: l(
      'Idéale pour les grandes séries : couleurs vives, résistantes et durables, sur sacs, textiles et objets publicitaires.',
      'Ideal for large runs: vivid, resistant and durable colours on bags, textiles and promotional items.',
      'مثالية للكميات الكبيرة: ألوان زاهية ومقاومة ودائمة على الحقائب والمنسوجات والمواد الترويجية.',
      'Ideal für große Auflagen: leuchtende, widerstandsfähige und langlebige Farben auf Taschen, Textilien und Werbeartikeln.',
    ),
    offer: [
      l('Sacs shopping (plusieurs tailles)', 'Shopping bags (several sizes)', 'أكياس تسوق (عدة أحجام)', 'Einkaufstaschen (mehrere Größen)'),
      l('T-shirts et textiles en série', 'T-shirts and textiles in volume', 'قمصان ومنسوجات بكميات كبيرة', 'T-Shirts und Textilien in Serie'),
      l('Impression une ou plusieurs couleurs', 'One or multi-colour printing', 'طباعة بلون واحد أو عدة ألوان', 'Ein- oder mehrfarbiger Druck'),
      l('Objets publicitaires', 'Promotional items', 'مواد ترويجية', 'Werbeartikel'),
    ],
    faq: [
      { q: l('Sérigraphie ou DTF : que choisir ?', 'Screen printing or DTF: which one?', 'الشاشة الحريرية أم DTF: أيهما أختار؟', 'Siebdruck oder DTF: was wählen?'), a: l('La sérigraphie est la plus économique en grande quantité avec peu de couleurs ; le DTF convient aux petites séries et aux visuels multicolores.', 'Screen printing is the most economical for large quantities with few colours; DTF suits small runs and full-colour artwork.', 'الشاشة الحريرية أوفر للكميات الكبيرة بألوان قليلة، أما DTF فيناسب الكميات الصغيرة والتصاميم متعددة الألوان.', 'Siebdruck ist bei großen Mengen mit wenigen Farben am günstigsten; DTF eignet sich für kleine Auflagen und vollfarbige Motive.') },
      { q: l('Le prix dépend de quoi ?', 'What does the price depend on?', 'على ماذا يعتمد السعر؟', 'Wovon hängt der Preis ab?'), a: l('De la quantité, de la taille et du nombre de couleurs. Envoyez-nous votre besoin pour un devis gratuit.', 'On quantity, size and number of colours. Send us your needs for a free quote.', 'على الكمية والحجم وعدد الألوان. أرسل لنا احتياجك لعرض سعر مجاني.', 'Von Menge, Größe und Farbanzahl. Senden Sie uns Ihren Bedarf für ein kostenloses Angebot.') },
    ],
  },
  {
    key: 'dtf',
    niche: 'print',
    slug: l('impression-dtf', 'dtf-printing', 'dtf', 'dtf-druck'),
    title: l('Impression DTF & marquage textile', 'DTF printing & textile marking', 'طباعة DTF والطباعة على النسيج', 'DTF-Druck & Textilveredelung'),
    lead: l(
      'Le DTF transfère vos logos en pleine couleur sur gilets, t-shirts et tenues de travail, même en petite quantité.',
      'DTF transfers your full-colour logos onto vests, T-shirts and workwear, even in small quantities.',
      'تنقل تقنية DTF شعاراتك بكل الألوان على السترات والقمصان وملابس العمل، حتى بكميات صغيرة.',
      'DTF überträgt Ihre vollfarbigen Logos auf Westen, T-Shirts und Arbeitskleidung, auch in kleinen Mengen.',
    ),
    offer: [
      l('Gilets haute visibilité', 'Hi-vis vests', 'سترات عالية الوضوح', 'Warnwesten'),
      l('T-shirts, sweats, tenues d’équipe', 'T-shirts, sweatshirts, team wear', 'قمصان، سترات، ملابس الفرق', 'T-Shirts, Sweatshirts, Teamkleidung'),
      l('Logos dos, poitrine, manches', 'Back, chest and sleeve logos', 'شعارات على الظهر والصدر والأكمام', 'Logos auf Rücken, Brust und Ärmel'),
      l('Pressage à chaud soigné, pièce par pièce', 'Careful heat-pressing, piece by piece', 'كبس حراري دقيق، قطعة بقطعة', 'Sorgfältiges Heißpressen, Stück für Stück'),
    ],
    faq: [
      { q: l('Quelle quantité minimum ?', 'What is the minimum quantity?', 'ما هي الكمية الدنيا؟', 'Welche Mindestmenge?'), a: l('Le DTF est rentable dès quelques pièces : c’est son principal avantage.', 'DTF is cost-effective from just a few pieces: that is its main advantage.', 'تقنية DTF مربحة ابتداءً من بضع قطع، وهذه أهم ميزاتها.', 'DTF lohnt sich schon ab wenigen Stücken, das ist sein größter Vorteil.') },
      { q: l('Est-ce que ça tient au lavage ?', 'Does it survive washing?', 'هل تصمد الطباعة أمام الغسيل؟', 'Hält es beim Waschen?'), a: l('Oui, un transfert DTF bien pressé résiste au lavage et à l’usage quotidien.', 'Yes, a properly pressed DTF transfer withstands washing and daily wear.', 'نعم، النقل بتقنية DTF المكبوس جيدًا يصمد أمام الغسيل والاستعمال اليومي.', 'Ja, ein korrekt gepresster DTF-Transfer hält Waschen und täglichem Gebrauch stand.') },
    ],
    hero: { slug: 'dtf-gilets-crds-daguiani', src: 'press', kind: 'video' },
  },
  {
    key: 'dtf-uv',
    niche: 'print',
    slug: l('impression-uv-objets', 'uv-printing-promotional-items', 'uv-printing', 'uv-druck-werbeartikel'),
    title: l('DTF-UV & impression sur objets', 'DTF-UV & printing on objects', 'DTF-UV والطباعة على الأغراض', 'DTF-UV & Druck auf Objekten'),
    lead: l(
      'Impression directe sur surfaces rigides : stylos, blocs-notes, clés USB… pour des goodies au rendu haut de gamme.',
      'Direct printing on rigid surfaces: pens, notepads, USB keys… for premium-looking goodies.',
      'طباعة مباشرة على الأسطح الصلبة: أقلام، دفاتر، مفاتيح USB… لهدايا ترويجية بمظهر راقٍ.',
      'Direktdruck auf festen Oberflächen: Stifte, Notizblöcke, USB-Sticks … für hochwertige Goodies.',
    ),
    offer: [
      l('Stylos et clés USB', 'Pens and USB keys', 'أقلام ومفاتيح USB', 'Stifte und USB-Sticks'),
      l('Blocs-notes et carnets', 'Notepads and notebooks', 'دفاتر ومذكرات', 'Notizblöcke und Notizbücher'),
      l('Objets rigides personnalisés', 'Custom rigid items', 'أغراض صلبة مخصصة', 'Individuelle feste Objekte'),
      l('Petites et moyennes séries', 'Small and medium runs', 'كميات صغيرة ومتوسطة', 'Kleine und mittlere Auflagen'),
    ],
    faq: [
      { q: l('Sur quels objets peut-on imprimer ?', 'Which items can you print on?', 'على أي أغراض يمكن الطباعة؟', 'Auf welchen Objekten können Sie drucken?'), a: l('Sur la plupart des surfaces rigides et planes. Envoyez-nous l’objet visé, nous confirmons la faisabilité.', 'On most flat, rigid surfaces. Tell us the item and we confirm feasibility.', 'على معظم الأسطح الصلبة والمسطحة. أخبرنا بالغرض وسنؤكد إمكانية الطباعة.', 'Auf den meisten festen, ebenen Flächen. Nennen Sie uns das Objekt, wir bestätigen die Machbarkeit.') },
      { q: l('Le rendu est-il durable ?', 'Is the result durable?', 'هل النتيجة دائمة؟', 'Ist das Ergebnis haltbar?'), a: l('Oui, l’impression UV offre une excellente résistance à l’usage.', 'Yes, UV printing offers excellent resistance to wear.', 'نعم، توفر الطباعة بالأشعة فوق البنفسجية مقاومة ممتازة للاستعمال.', 'Ja, UV-Druck ist sehr widerstandsfähig.') },
    ],
    hero: { slug: 'field', src: 'sparta-dtf-uv', kind: 'img' },
    gallery: [
      F('sparta-dtf-uv', 'Stickers DTF-UV pour SPARTA', 'DTF-UV stickers for SPARTA', 'ملصقات DTF-UV لـ SPARTA', 'DTF-UV-Sticker für SPARTA'),
      F('ultrapack-goodies', 'Stylos et blocs-notes Ultra Pack personnalisés en UV', 'Ultra Pack pens and notepads personalised with UV printing', 'أقلام ودفاتر Ultra Pack مخصصة بالطباعة UV', 'Ultra-Pack-Stifte und Notizblöcke mit UV-Druck'),
    ],
  },
  {
    key: 'affichage-exterieur',
    hero: { slug: 'field', src: 'dhl-poster', kind: 'img' },
    niche: 'print',
    slug: l('affichage-exterieur', 'outdoor-advertising', 'outdoor-advertising', 'aussenwerbung'),
    title: l('Affichage extérieur & écrans publicitaires', 'Outdoor advertising & screens', 'الإعلانات الخارجية والشاشات', 'Außenwerbung & Werbebildschirme'),
    lead: l(
      'Conception, installation et location d’écrans publicitaires sur autoroute, en centre-ville et sur d’autres emplacements stratégiques.',
      'Design, installation and rental of advertising screens on highways, in city centres and other strategic locations.',
      'تصميم وتركيب وتأجير شاشات إعلانية على الطرق السريعة وفي مراكز المدن ومواقع استراتيجية أخرى.',
      'Konzeption, Installation und Vermietung von Werbebildschirmen an Autobahnen, in Innenstädten und an weiteren strategischen Standorten.',
    ),
    offer: [
      l('Écrans sur autoroute et en ville', 'Highway and city screens', 'شاشات على الطرق السريعة وفي المدن', 'Bildschirme an Autobahnen und in Städten'),
      l('Conception des contenus', 'Content design', 'تصميم المحتوى', 'Gestaltung der Inhalte'),
      l('Installation', 'Installation', 'التركيب', 'Installation'),
      l('Location d’emplacements', 'Location rental', 'تأجير المواقع', 'Standortvermietung'),
    ],
    faq: [
      { q: l('Pouvez-vous créer les visuels ?', 'Can you create the visuals?', 'هل يمكنكم إنشاء المرئيات؟', 'Können Sie die Visuals erstellen?'), a: l('Oui, en image fixe ou animée, au bon format pour l’écran.', 'Yes, still or animated, in the right format for the screen.', 'نعم، ثابتة أو متحركة، بالمقاس المناسب للشاشة.', 'Ja, statisch oder animiert, im passenden Format für den Bildschirm.') },
      { q: l('Comment obtenir les disponibilités ?', 'How do I check availability?', 'كيف أعرف المواقع المتاحة؟', 'Wie erfahre ich die Verfügbarkeit?'), a: l('Contactez-nous avec la ville et la période souhaitées.', 'Contact us with the city and period you have in mind.', 'تواصل معنا مع ذكر المدينة والفترة المطلوبتين.', 'Kontaktieren Sie uns mit Stadt und gewünschtem Zeitraum.') },
    ],
  },
  // ───────── 02 Events ─────────
  {
    key: 'stands',
    niche: 'events',
    slug: l('amenagement-stands', 'trade-show-stands', 'stands', 'messestandbau'),
    title: l('Aménagement de stands', 'Trade-show stands', 'تجهيز أجنحة المعارض', 'Messestandbau'),
    lead: l(
      'De la conception à la pose : nous habillons votre stand à l’image de votre marque, même dans des délais très courts.',
      'From design to installation: we dress your stand in your brand’s image, even on very tight deadlines.',
      'من التصميم إلى التركيب: نجهّز جناحك على صورة علامتك، حتى في آجال قصيرة جدًا.',
      'Von der Konzeption bis zur Montage: Wir gestalten Ihren Stand im Look Ihrer Marke, auch bei sehr knappen Fristen.',
    ),
    offer: [
      l('Habillage des murs et cloisons', 'Wall and partition dressing', 'تكسية الجدران والحواجز', 'Wand- und Trennwandgestaltung'),
      l('Roll-ups, kakémonos, comptoirs', 'Roll-ups, banners, counters', 'رول أب، لافتات عمودية، منصات استقبال', 'Roll-ups, Banner, Theken'),
      l('Supports imprimés pour le salon', 'Printed materials for the show', 'مطبوعات للمعرض', 'Drucksachen für die Messe'),
      l('Pose sur site, y compris de nuit', 'On-site installation, overnight if needed', 'التركيب في الموقع، ليلًا إن لزم', 'Montage vor Ort, auch über Nacht'),
    ],
    faq: [
      { q: l('Quel délai faut-il prévoir ?', 'How much lead time do you need?', 'كم من الوقت تحتاجون؟', 'Wie viel Vorlauf brauchen Sie?'), a: l('Idéalement une à deux semaines. En urgence, nous avons déjà habillé un stand en moins de 12 heures.', 'Ideally one to two weeks. In an emergency, we have dressed a stand in under 12 hours.', 'من أسبوع إلى أسبوعين في الحالة المثالية. وفي الحالات المستعجلة، سبق أن جهّزنا جناحًا في أقل من 12 ساعة.', 'Idealerweise ein bis zwei Wochen. Im Notfall haben wir einen Stand schon in unter 12 Stunden gestaltet.') },
      { q: l('Travaillez-vous à partir de nos fichiers ?', 'Do you work from our files?', 'هل تعملون انطلاقًا من ملفاتنا؟', 'Arbeiten Sie mit unseren Dateien?'), a: l('Oui, ou nous concevons l’habillage pour vous.', 'Yes, or we design the dressing for you.', 'نعم، أو نصمم التكسية لكم.', 'Ja, oder wir gestalten das Design für Sie.') },
    ],
    hero: { slug: 'astoria-ecsel-expo-2026', src: 'after', kind: 'img' },
    gallery: [
      F('all-plast-stand', 'Visuel de stand All Plast (conception et impression)', 'All Plast stand visual (design and print)', 'تصميم جناح All Plast (تصميم وطباعة)', 'All-Plast-Standgrafik (Gestaltung und Druck)'),
    ],
  },
  {
    key: 'plv',
    niche: 'events',
    slug: l('plv', 'pos-displays', 'pos-displays', 'pos-displays'),
    title: l('PLV — Publicité sur le lieu de vente', 'POS displays', 'الإعلان في نقاط البيع', 'POS-Werbung'),
    lead: l(
      'Bois, métal, forex, plexi, verre ou carton : des présentoirs et supports qui plongent le client dans votre univers.',
      'Wood, metal, forex, plexi, glass or cardboard: displays that immerse customers in your brand world.',
      'خشب، معدن، فوركس، بليكسي، زجاج أو كرتون: عارضات ودعائم تغمر العميل في عالم علامتك.',
      'Holz, Metall, Forex, Plexi, Glas oder Karton: Displays, die Kunden in Ihre Markenwelt eintauchen lassen.',
    ),
    offer: [
      l('Présentoirs et comptoirs', 'Displays and counters', 'عارضات ومنصات', 'Displays und Theken'),
      l('Kakémonos et roll-ups', 'Banners and roll-ups', 'لافتات عمودية ورول أب', 'Banner und Roll-ups'),
      l('Conseil matériaux', 'Material advice', 'استشارة في المواد', 'Materialberatung'),
      l('Fabrication via notre réseau de partenaires', 'Fabrication through our partner network', 'التصنيع عبر شبكة شركائنا', 'Fertigung über unser Partnernetzwerk'),
    ],
    faq: [
      { q: l('Quel matériau choisir ?', 'Which material should I choose?', 'أي مادة أختار؟', 'Welches Material soll ich wählen?'), a: l('Cela dépend de la durée d’usage, du lieu et du budget. Nous vous conseillons avant fabrication.', 'It depends on how long it will be used, where, and your budget. We advise you before production.', 'يعتمد ذلك على مدة الاستعمال والمكان والميزانية. ننصحك قبل التصنيع.', 'Das hängt von Nutzungsdauer, Ort und Budget ab. Wir beraten Sie vor der Fertigung.') },
      { q: l('Livrez-vous partout en Algérie ?', 'Do you deliver across Algeria?', 'هل توصلون إلى كل الجزائر؟', 'Liefern Sie in ganz Algerien?'), a: l('Oui, dans toutes les wilayas.', 'Yes, to every wilaya.', 'نعم، إلى جميع الولايات.', 'Ja, in alle Wilayas.') },
    ],
    hero: { slug: 'field', src: 'loge-rollup', kind: 'img' },
    gallery: [
      F('loge-rollup', 'Roll-up pour LOGE', 'Roll-up banner for LOGE', 'رول أب لـ LOGE', 'Roll-up für LOGE'),
      F('all-plast-rollup', 'Roll-up All Plast (conception et impression)', 'All Plast roll-up (design and print)', 'رول أب All Plast (تصميم وطباعة)', 'All-Plast-Roll-up (Gestaltung und Druck)'),
    ],
  },
  {
    key: 'signaletique',
    niche: 'events',
    slug: l('signaletique', 'signage', 'signage', 'beschilderung'),
    title: l('Signalétique & systèmes d’exposition', 'Signage & display systems', 'اللافتات وأنظمة العرض', 'Beschilderung & Displaysysteme'),
    lead: l(
      'Orientation, panneaux et systèmes d’exposition pour vos événements et vos locaux, avec les meilleurs partenaires.',
      'Wayfinding, panels and display systems for your events and premises, with the best partners.',
      'لافتات توجيه وألواح وأنظمة عرض لفعالياتك ومقراتك، بالتعاون مع أفضل الشركاء.',
      'Wegeleitung, Schilder und Displaysysteme für Ihre Events und Räume, mit den besten Partnern.',
    ),
    offer: [
      l('Signalétique d’orientation', 'Wayfinding signage', 'لافتات التوجيه', 'Leitsysteme'),
      l('Panneaux et totems', 'Panels and totems', 'ألواح وأعمدة إعلانية', 'Schilder und Stelen'),
      l('Systèmes d’exposition modulaires', 'Modular display systems', 'أنظمة عرض قابلة للتركيب', 'Modulare Displaysysteme'),
      l('Pose sur site', 'On-site installation', 'التركيب في الموقع', 'Montage vor Ort'),
    ],
    faq: [
      { q: l('Intérieur ou extérieur ?', 'Indoor or outdoor?', 'داخلي أم خارجي؟', 'Innen oder außen?'), a: l('Les deux : nous adaptons les matériaux à l’environnement.', 'Both: we adapt the materials to the environment.', 'كلاهما: نكيّف المواد حسب البيئة.', 'Beides: Wir passen die Materialien an die Umgebung an.') },
      { q: l('Pouvez-vous concevoir le plan de signalétique ?', 'Can you design the signage plan?', 'هل يمكنكم تصميم مخطط اللافتات؟', 'Können Sie das Beschilderungskonzept erstellen?'), a: l('Oui, à partir du plan de votre lieu ou de votre événement.', 'Yes, from the layout of your venue or event.', 'نعم، انطلاقًا من مخطط مكانك أو فعاليتك.', 'Ja, auf Basis des Grundrisses Ihres Ortes oder Events.') },
    ],
  },
  {
    key: 'branding-espaces',
    niche: 'events',
    slug: l('branding-interieur-exterieur', 'interior-exterior-branding', 'space-branding', 'innen-aussenbranding'),
    title: l('Branding intérieur & extérieur', 'Interior & exterior branding', 'الهوية الداخلية والخارجية', 'Innen- & Außenbranding'),
    lead: l(
      'Aménagement, décoration ou rebranding de vos locaux : vos espaces deviennent un support de marque.',
      'Layout, decoration or rebranding of your premises: your spaces become a brand medium.',
      'تهيئة مقراتك أو تزيينها أو إعادة تصميم هويتها: تصبح مساحاتك وسيلة لعلامتك.',
      'Gestaltung, Dekoration oder Rebranding Ihrer Räume: Ihre Flächen werden zum Markenträger.',
    ),
    offer: [
      l('Habillage de murs et vitrines', 'Wall and window graphics', 'تكسية الجدران والواجهات', 'Wand- und Schaufenstergestaltung'),
      l('Enseignes et façades', 'Signs and façades', 'لوحات المحلات والواجهات', 'Schilder und Fassaden'),
      l('Décoration aux couleurs de la marque', 'Brand-coloured decoration', 'ديكور بألوان العلامة', 'Dekoration in Markenfarben'),
      l('Rebranding de locaux', 'Premises rebranding', 'إعادة هوية المقرات', 'Rebranding von Räumen'),
    ],
    faq: [
      { q: l('Pouvez-vous intervenir hors horaires ?', 'Can you work outside opening hours?', 'هل يمكنكم العمل خارج أوقات الدوام؟', 'Arbeiten Sie auch außerhalb der Öffnungszeiten?'), a: l('Oui, la pose peut se faire le soir ou la nuit pour ne pas gêner votre activité.', 'Yes, installation can be done in the evening or overnight so as not to disrupt your business.', 'نعم، يمكن التركيب مساءً أو ليلًا حتى لا يتأثر نشاطك.', 'Ja, die Montage kann abends oder nachts erfolgen, um Ihren Betrieb nicht zu stören.') },
      { q: l('Faut-il avoir une charte graphique ?', 'Do I need brand guidelines?', 'هل أحتاج إلى دليل هوية؟', 'Brauche ich einen Styleguide?'), a: l('Non, nous pouvons la créer avec vous.', 'No, we can create one with you.', 'لا، يمكننا إنشاؤه معك.', 'Nein, wir können ihn mit Ihnen erstellen.') },
    ],
  },
  {
    key: 'goodies',
    niche: 'events',
    slug: l('cadeaux-entreprise-goodies', 'corporate-gifts', 'corporate-gifts', 'firmengeschenke'),
    title: l('Cadeaux d’entreprise & goodies', 'Corporate gifts & goodies', 'هدايا الشركات والمواد الترويجية', 'Firmengeschenke & Goodies'),
    lead: l(
      'Des goodies personnalisés avec votre logo, choisis pour être gardés et utilisés, pas jetés.',
      'Goodies personalised with your logo, chosen to be kept and used, not thrown away.',
      'هدايا ترويجية تحمل شعارك، مختارة لتُحفظ وتُستعمل لا لتُرمى.',
      'Goodies mit Ihrem Logo, ausgewählt, um behalten und benutzt zu werden.',
    ),
    offer: [
      l('Stylos, carnets, clés USB', 'Pens, notebooks, USB keys', 'أقلام، دفاتر، مفاتيح USB', 'Stifte, Notizbücher, USB-Sticks'),
      l('Sacs et textiles', 'Bags and textiles', 'حقائب ومنسوجات', 'Taschen und Textilien'),
      l('Coffrets cadeaux', 'Gift boxes', 'علب هدايا', 'Geschenkboxen'),
      l('Marquage sérigraphie, DTF ou UV', 'Screen, DTF or UV marking', 'طباعة بالشاشة الحريرية أو DTF أو UV', 'Veredelung per Siebdruck, DTF oder UV'),
    ],
    faq: [
      { q: l('Quel est le délai habituel ?', 'What is the usual lead time?', 'ما هي المدة المعتادة؟', 'Wie lange dauert es normalerweise?'), a: l('Il dépend de l’objet et de la quantité ; nous vous le confirmons dans le devis.', 'It depends on the item and quantity; we confirm it in the quote.', 'يعتمد على الغرض والكمية، ونؤكده في عرض السعر.', 'Das hängt von Artikel und Menge ab; wir bestätigen es im Angebot.') },
      { q: l('Pouvez-vous proposer des idées ?', 'Can you suggest ideas?', 'هل يمكنكم اقتراح أفكار؟', 'Können Sie Ideen vorschlagen?'), a: l('Oui, selon votre budget, votre cible et l’occasion.', 'Yes, based on your budget, audience and occasion.', 'نعم، حسب ميزانيتك وجمهورك والمناسبة.', 'Ja, je nach Budget, Zielgruppe und Anlass.') },
    ],
    hero: { slug: 'field', src: 'ultrapack-goodies', kind: 'img' },
    gallery: [
      F('ultrapack-goodies', 'Goodies Ultra Pack : stylos et blocs-notes personnalisés en UV', 'Ultra Pack goodies: pens and notepads personalised with UV printing', 'هدايا Ultra Pack: أقلام ودفاتر مخصصة بالطباعة UV', 'Ultra-Pack-Werbeartikel: Stifte und Notizblöcke mit UV-Druck'),
    ],
  },
  {
    key: 'organisation-evenements',
    niche: 'events',
    slug: l('organisation-evenements', 'event-organisation', 'event-organisation', 'eventorganisation'),
    title: l('Organisation d’événements', 'Event organisation', 'تنظيم الفعاليات', 'Eventorganisation'),
    lead: l(
      'Planification, coordination, identité et contenus : nous accompagnons vos événements, du festival à la course solidaire.',
      'Planning, coordination, identity and content: we support your events, from festivals to charity races.',
      'تخطيط، تنسيق، هوية ومحتوى: نرافق فعالياتك، من المهرجانات إلى السباقات التضامنية.',
      'Planung, Koordination, Identität und Inhalte: Wir begleiten Ihre Events, vom Festival bis zum Benefizlauf.',
    ),
    offer: [
      l('Planification et rétroplanning', 'Planning and schedules', 'التخطيط والجدولة', 'Planung und Zeitpläne'),
      l('Identité visuelle de l’événement', 'Event visual identity', 'الهوية البصرية للفعالية', 'Visuelle Identität des Events'),
      l('Contenus réseaux sociaux et vidéo', 'Social media and video content', 'محتوى التواصل الاجتماعي والفيديو', 'Social-Media- und Videoinhalte'),
      l('Supports : affiches, dossards, attestations', 'Materials: posters, bibs, certificates', 'المطبوعات: ملصقات، أرقام السباق، شهادات', 'Materialien: Plakate, Startnummern, Urkunden'),
    ],
    faq: [
      { q: l('Quels types d’événements ?', 'What kinds of events?', 'ما أنواع الفعاليات؟', 'Welche Arten von Events?'), a: l('Festivals, courses, journées médicales, salons et événements d’entreprise.', 'Festivals, races, medical days, trade shows and corporate events.', 'مهرجانات، سباقات، أيام طبية، معارض وفعاليات الشركات.', 'Festivals, Läufe, Fachtage, Messen und Firmenevents.') },
      { q: l('Pouvez-vous gérer seulement une partie ?', 'Can you handle just part of it?', 'هل يمكنكم التكفل بجزء فقط؟', 'Können Sie nur einen Teil übernehmen?'), a: l('Oui : identité seule, contenus seuls, ou accompagnement complet.', 'Yes: identity only, content only, or full support.', 'نعم: الهوية فقط، أو المحتوى فقط، أو المرافقة الكاملة.', 'Ja: nur Identität, nur Inhalte oder komplette Begleitung.') },
    ],
    hero: { slug: 'les-cahiers-du-praticien-campus-diabete', src: 'group-banner', kind: 'img' },
    gallery: [
      F('asmaresp-race-arch', 'Départ d’une course organisée par A.ASMA.RESP', 'Start of a race organised by A.ASMA.RESP', 'انطلاق سباق نظمته A.ASMA.RESP', 'Start eines von A.ASMA.RESP organisierten Laufs'),
      F('gala-event', 'Dîner de gala', 'Gala dinner', 'حفل عشاء', 'Galadinner'),
      F('saonorl-congress-poster', '11e congrès SAONORL : conception, planification et suivi technique', '11th SAONORL congress: design, planning and technical support', 'المؤتمر الحادي عشر لـ SAONORL: تصميم وتخطيط ومتابعة تقنية', '11. SAONORL-Kongress: Gestaltung, Planung und technische Betreuung'),
    ],
  },
  // ───────── 04 Design ─────────
  {
    key: 'identite-visuelle',
    niche: 'design',
    slug: l('identite-visuelle-logo', 'logo-brand-identity', 'brand-identity', 'logo-markenidentitaet'),
    title: l('Identité visuelle : logo & charte', 'Brand identity: logo & guidelines', 'الهوية البصرية: الشعار ودليل الهوية', 'Markenidentität: Logo & Styleguide'),
    lead: l(
      'Logo, couleurs, typographies et règles d’usage : une identité cohérente, livrée dans une charte claire.',
      'Logo, colours, typefaces and usage rules: a coherent identity, delivered in clear guidelines.',
      'شعار، ألوان، خطوط وقواعد استعمال: هوية متناسقة تُسلَّم في دليل واضح.',
      'Logo, Farben, Schriften und Regeln: eine stimmige Identität in einem klaren Styleguide.',
    ),
    offer: [
      l('Création de logo et déclinaisons', 'Logo design and variants', 'تصميم الشعار ومتغيراته', 'Logo-Design und Varianten'),
      l('Charte graphique complète', 'Complete brand guidelines', 'دليل هوية كامل', 'Vollständiger Styleguide'),
      l('Mascotte et univers de marque', 'Mascot and brand world', 'تميمة وعالم العلامة', 'Maskottchen und Markenwelt'),
      l('Application sur tous les supports', 'Application to every medium', 'تطبيقها على كل الوسائط', 'Anwendung auf alle Medien'),
    ],
    faq: [
      { q: l('Que contient la charte ?', 'What do the guidelines include?', 'ماذا يتضمن الدليل؟', 'Was enthält der Styleguide?'), a: l('Logo et variantes, couleurs, typographies, règles d’usage et exemples d’application. Celle d’AMK Onglerie fait 27 pages.', 'Logo and variants, colours, typefaces, usage rules and application examples. AMK Onglerie’s runs to 27 pages.', 'الشعار ومتغيراته، الألوان، الخطوط، قواعد الاستعمال وأمثلة التطبيق. دليل AMK Onglerie من 27 صفحة.', 'Logo und Varianten, Farben, Schriften, Regeln und Anwendungsbeispiele. Der von AMK Onglerie umfasst 27 Seiten.') },
      { q: l('Recevrai-je les fichiers sources ?', 'Will I get the source files?', 'هل سأحصل على الملفات المصدرية؟', 'Bekomme ich die Quelldateien?'), a: l('Oui : vectoriels (SVG, PDF) et formats web (PNG).', 'Yes: vector (SVG, PDF) and web formats (PNG).', 'نعم: ملفات متجهة (SVG، PDF) وصيغ الويب (PNG).', 'Ja: Vektor (SVG, PDF) und Webformate (PNG).') },
    ],
    hero: { slug: 'amk-onglerie', src: 'guidelines', kind: 'img' },
    gallery: [
      F('winnpro-logo', 'Logo et déclinaisons pour Winnpro', 'Logo and variations for Winnpro', 'شعار Winnpro وتنويعاته', 'Logo und Varianten für Winnpro'),
      F('jsb-logo', 'Écusson du club J.S.B', 'J.S.B club crest', 'شعار نادي J.S.B', 'Vereinswappen J.S.B'),
      F('saturne-export-identity', 'Identité de SARL Saturne Export : palette, logo, typographie', 'SARL Saturne Export identity: palette, logo, typography', 'هوية SARL Saturne Export: الألوان، الشعار، الخط', 'Identität von SARL Saturne Export: Palette, Logo, Typografie'),
      F('goobiro-logo', 'Logo GooBiro sur fonds de couleur', 'GooBiro logo on colour backgrounds', 'شعار GooBiro على خلفيات ملونة', 'GooBiro-Logo auf Farbflächen'),
      F('dr-kherroubi-sticker', 'Monogramme et sticker pour Dr Kherroubi Khadidja', 'Monogram and sticker for Dr Kherroubi Khadidja', 'مونوغرام وملصق للدكتورة خروبي خديجة', 'Monogramm und Sticker für Dr. Kherroubi Khadidja'),
    ],
  },
  {
    key: 'conception-graphique',
    niche: 'design',
    slug: l('conception-graphique-edition', 'graphic-editorial-design', 'graphic-design', 'grafik-editorial-design'),
    title: l('Conception graphique & édition', 'Graphic & editorial design', 'التصميم الجرافيكي والتحريري', 'Grafik- & Editorial Design'),
    lead: l(
      'Magazines, brochures, présentations, affiches et supports d’événement : une mise en page claire qui se lit facilement.',
      'Magazines, brochures, presentations, posters and event materials: clear layouts that are easy to read.',
      'مجلات، كتيبات، عروض تقديمية، ملصقات ومطبوعات الفعاليات: إخراج واضح وسهل القراءة.',
      'Magazine, Broschüren, Präsentationen, Plakate und Eventmaterial: klare, gut lesbare Layouts.',
    ),
    offer: [
      l('Magazines et publications', 'Magazines and publications', 'مجلات ومنشورات', 'Magazine und Publikationen'),
      l('Présentations et rapports', 'Presentations and reports', 'عروض تقديمية وتقارير', 'Präsentationen und Berichte'),
      l('Affiches et visuels bilingues FR/AR', 'Bilingual FR/AR posters and visuals', 'ملصقات ومرئيات ثنائية اللغة', 'Zweisprachige FR/AR-Plakate und Visuals'),
      l('Fichiers prêts pour l’imprimeur', 'Print-ready files', 'ملفات جاهزة للطباعة', 'Druckfertige Dateien'),
    ],
    faq: [
      { q: l('Pouvez-vous mettre en page un magazine entier ?', 'Can you lay out an entire magazine?', 'هل يمكنكم إخراج مجلة كاملة؟', 'Können Sie ein ganzes Magazin setzen?'), a: l('Oui : nous avons mis en page les 96 pages des Cahiers du Praticien n°07.', 'Yes: we laid out all 96 pages of Les Cahiers du Praticien no. 07.', 'نعم: أخرجنا 96 صفحة من Les Cahiers du Praticien العدد 07.', 'Ja: Wir haben alle 96 Seiten der Cahiers du Praticien Nr. 07 gesetzt.') },
      { q: l('Travaillez-vous en arabe ?', 'Do you work in Arabic?', 'هل تعملون بالعربية؟', 'Arbeiten Sie auf Arabisch?'), a: l('Oui, en français, arabe, anglais et allemand.', 'Yes, in French, Arabic, English and German.', 'نعم، بالفرنسية والعربية والإنجليزية والألمانية.', 'Ja, auf Französisch, Arabisch, Englisch und Deutsch.') },
    ],
    hero: { slug: 'les-cahiers-du-praticien-campus-diabete', src: 'magazine', kind: 'img' },
    gallery: [
      F('dhl-poster', 'Affiche promotionnelle DHL (conception et impression)', 'DHL promotional poster (design and print)', 'ملصق ترويجي لـ DHL (تصميم وطباعة)', 'DHL-Werbeplakat (Gestaltung und Druck)'),
      F('saonorl-congress-poster', 'Affiche du 11e congrès SAONORL', 'Poster for the 11th SAONORL congress', 'ملصق المؤتمر الحادي عشر لـ SAONORL', 'Plakat des 11. SAONORL-Kongresses'),
    ],
  },
  // ───────── 05 Digital ─────────
  {
    key: 'social-media',
    niche: 'digital',
    slug: l('gestion-reseaux-sociaux', 'social-media-management', 'social-media', 'social-media-management'),
    title: l('Gestion des réseaux sociaux', 'Social media management', 'إدارة وسائل التواصل الاجتماعي', 'Social-Media-Management'),
    lead: l(
      'Stratégie, calendrier éditorial et direction artistique : une présence régulière et cohérente sur Instagram, TikTok, Facebook et LinkedIn.',
      'Strategy, content calendar and art direction: a steady, coherent presence on Instagram, TikTok, Facebook and LinkedIn.',
      'استراتيجية، تقويم محتوى وإدارة فنية: حضور منتظم ومتناسق على إنستغرام وتيك توك وفيسبوك ولينكدإن.',
      'Strategie, Redaktionsplan und Art Direction: eine regelmäßige, stimmige Präsenz auf Instagram, TikTok, Facebook und LinkedIn.',
    ),
    offer: [
      l('Stratégie et ligne éditoriale', 'Strategy and editorial line', 'الاستراتيجية والخط التحريري', 'Strategie und Redaktionslinie'),
      l('Calendrier éditorial mensuel', 'Monthly content calendar', 'تقويم محتوى شهري', 'Monatlicher Redaktionsplan'),
      l('Guide de style pour les visuels', 'Visual style guide', 'دليل أسلوب للمرئيات', 'Styleguide für Visuals'),
      l('Posts, carrousels et stories', 'Posts, carousels and stories', 'منشورات ومنشورات متعددة وقصص', 'Posts, Karussells und Stories'),
    ],
    faq: [
      { q: l('Sur quels réseaux ?', 'Which networks?', 'على أي شبكات؟', 'Welche Netzwerke?'), a: l('Instagram, TikTok, Facebook et LinkedIn, selon votre cible.', 'Instagram, TikTok, Facebook and LinkedIn, depending on your audience.', 'إنستغرام وتيك توك وفيسبوك ولينكدإن حسب جمهورك.', 'Instagram, TikTok, Facebook und LinkedIn, je nach Zielgruppe.') },
      { q: l('Publiez-vous dans plusieurs langues ?', 'Do you post in several languages?', 'هل تنشرون بعدة لغات؟', 'Posten Sie in mehreren Sprachen?'), a: l('Oui, en français, arabe, anglais et allemand.', 'Yes, in French, Arabic, English and German.', 'نعم، بالفرنسية والعربية والإنجليزية والألمانية.', 'Ja, auf Französisch, Arabisch, Englisch und Deutsch.') },
    ],
    hero: { slug: 'career-pro-kit', src: 'posts', kind: 'img' },
  },
  // ───────── 06 Web ─────────
  {
    key: 'sites-web',
    niche: 'web',
    slug: l('creation-site-web', 'website-design', 'website-design', 'website-erstellung'),
    title: l('Création de sites web', 'Website design', 'تصميم المواقع الإلكترونية', 'Website-Erstellung'),
    lead: l(
      'Des sites rapides, responsive et multilingues, pensés pour être trouvés sur Google et pour convertir vos visiteurs en clients.',
      'Fast, responsive, multilingual websites, built to be found on Google and to turn visitors into clients.',
      'مواقع سريعة ومتجاوبة ومتعددة اللغات، مصممة لتظهر على Google ولتحويل الزوار إلى عملاء.',
      'Schnelle, responsive, mehrsprachige Websites, gemacht, um bei Google gefunden zu werden und Besucher zu Kunden zu machen.',
    ),
    offer: [
      l('Sites vitrines et catalogues', 'Showcase and catalogue sites', 'مواقع تعريفية وكتالوجات', 'Unternehmens- und Katalogseiten'),
      l('Multilingue, arabe inclus', 'Multilingual, Arabic included', 'متعددة اللغات بما فيها العربية', 'Mehrsprachig, inklusive Arabisch'),
      l('Référencement Google de base', 'Core Google SEO', 'تحسين أساسي للظهور على Google', 'Grundlegende Google-SEO'),
      l('Commandes via WhatsApp ou Instagram', 'Orders via WhatsApp or Instagram', 'الطلبات عبر واتساب أو إنستغرام', 'Bestellungen über WhatsApp oder Instagram'),
    ],
    faq: [
      { q: l('Mon site sera-t-il en arabe ?', 'Will my site be in Arabic?', 'هل سيكون موقعي بالعربية؟', 'Wird meine Website auf Arabisch sein?'), a: l('Oui si vous le souhaitez, avec une mise en page de droite à gauche.', 'Yes if you wish, with a right-to-left layout.', 'نعم إن رغبت، بتنسيق من اليمين إلى اليسار.', 'Ja, auf Wunsch mit Layout von rechts nach links.') },
      { q: l('Avez-vous un exemple ?', 'Do you have an example?', 'هل لديكم مثال؟', 'Haben Sie ein Beispiel?'), a: l('Le site d’AMK Onglerie (FR/AR/EN) : amk-onglerie.netlify.app.', 'AMK Onglerie’s website (FR/AR/EN): amk-onglerie.netlify.app.', 'موقع AMK Onglerie (بالفرنسية والعربية والإنجليزية): amk-onglerie.netlify.app.', 'Die Website von AMK Onglerie (FR/AR/EN): amk-onglerie.netlify.app.') },
    ],
  },
  // ───────── 07 Content ─────────
  {
    key: 'production-video',
    niche: 'content',
    slug: l('production-video', 'video-production', 'video-production', 'videoproduktion'),
    title: l('Production vidéo', 'Video production', 'إنتاج الفيديو', 'Videoproduktion'),
    lead: l(
      'Interviews, couverture d’événements et vidéos pour les réseaux : tournage et montage au service de votre image.',
      'Interviews, event coverage and social videos: filming and editing that serve your image.',
      'مقابلات، تغطية فعاليات وفيديوهات للشبكات الاجتماعية: تصوير ومونتاج في خدمة صورتك.',
      'Interviews, Eventberichte und Social-Videos: Dreh und Schnitt im Dienst Ihres Images.',
    ),
    offer: [
      l('Interviews sur salon ou en entreprise', 'Interviews at shows or on site', 'مقابلات في المعارض أو المؤسسات', 'Interviews auf Messen oder vor Ort'),
      l('Couverture d’événements et de courses', 'Event and race coverage', 'تغطية الفعاليات والسباقات', 'Event- und Laufberichterstattung'),
      l('Formats courts pour Reels et TikTok', 'Short formats for Reels and TikTok', 'صيغ قصيرة لريلز وتيك توك', 'Kurzformate für Reels und TikTok'),
      l('Montage et sous-titres', 'Editing and subtitles', 'مونتاج وترجمة نصية', 'Schnitt und Untertitel'),
    ],
    faq: [
      { q: l('Vous déplacez-vous ?', 'Do you travel?', 'هل تتنقلون؟', 'Kommen Sie vor Ort?'), a: l('Oui, partout en Algérie, comme pour l’El Kantara Marathon.', 'Yes, anywhere in Algeria, as for the El Kantara Marathon.', 'نعم، إلى أي مكان في الجزائر، كما في ماراثون القنطرة.', 'Ja, überall in Algerien, wie beim El Kantara Marathon.') },
      { q: l('Quels formats livrez-vous ?', 'Which formats do you deliver?', 'ما الصيغ التي تسلمونها؟', 'Welche Formate liefern Sie?'), a: l('Vertical pour les réseaux, horizontal pour le web et les écrans.', 'Vertical for social media, horizontal for the web and screens.', 'عمودي للشبكات الاجتماعية، أفقي للويب والشاشات.', 'Hochformat für Social Media, Querformat für Web und Bildschirme.') },
    ],
  },
  {
    key: 'motion-design',
    niche: 'content',
    slug: l('motion-design', 'motion-design', 'motion-design', 'motion-design'),
    title: l('Motion design & animation', 'Motion design & animation', 'التصميم المتحرك والتحريك', 'Motion Design & Animation'),
    lead: l(
      'Logos animés, contenus pour murs LED et vidéos explicatives : vos messages prennent vie à l’écran.',
      'Animated logos, LED-wall content and explainer videos: your messages come to life on screen.',
      'شعارات متحركة، محتوى لشاشات LED وفيديوهات توضيحية: رسائلك تنبض بالحياة على الشاشة.',
      'Animierte Logos, Inhalte für LED-Wände und Erklärvideos: Ihre Botschaften werden lebendig.',
    ),
    offer: [
      l('Animation de logo', 'Logo animation', 'تحريك الشعار', 'Logo-Animation'),
      l('Contenus pour murs LED', 'LED wall content', 'محتوى لشاشات LED', 'Inhalte für LED-Wände'),
      l('Vidéos explicatives avec voix off', 'Explainer videos with voice-over', 'فيديوهات توضيحية بتعليق صوتي', 'Erklärvideos mit Voice-over'),
      l('Habillage vidéo pour les réseaux', 'Video packaging for social media', 'تغليف بصري للفيديو على الشبكات', 'Video-Branding für Social Media'),
    ],
    faq: [
      { q: l('Pouvez-vous animer mon logo existant ?', 'Can you animate my existing logo?', 'هل يمكنكم تحريك شعاري الحالي؟', 'Können Sie mein bestehendes Logo animieren?'), a: l('Oui, à partir de votre fichier vectoriel, comme pour le restaurant Bosco.', 'Yes, from your vector file, as we did for Bosco restaurant.', 'نعم، انطلاقًا من ملفك المتجه، كما فعلنا مع مطعم Bosco.', 'Ja, auf Basis Ihrer Vektordatei, wie beim Restaurant Bosco.') },
      { q: l('Quels formats pour un écran LED ?', 'What formats for an LED screen?', 'ما الصيغ المناسبة لشاشة LED؟', 'Welche Formate für eine LED-Wand?'), a: l('Nous livrons à la résolution exacte de votre écran.', 'We deliver at your screen’s exact resolution.', 'نسلّم بالدقة المطابقة لشاشتك.', 'Wir liefern in der exakten Auflösung Ihres Bildschirms.') },
    ],
    hero: { slug: 'bosco-led-wall', src: 'logo-reveal', kind: 'video' },
  },
];

export const serviceByKey = (k: string) => SERVICES.find((s) => s.key === k);
export const servicesOf = (niche: NicheKey) => SERVICES.filter((s) => s.niche === niche);
