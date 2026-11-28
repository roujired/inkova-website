import type { Lang } from '../lib/i18n';

type L = Record<Lang, string>;
const l = (fr: string, en: string, ar: string, de: string): L => ({ fr, en, ar, de });

/** General FAQ (decisions doc §7): honest answers only, no prices. */
export const FAQ: { q: L; a: L }[] = [
  {
    q: l('Où êtes-vous situés ?', 'Where are you based?', 'أين يقع مقركم؟', 'Wo sind Sie ansässig?'),
    a: l(
      'À Alger (Route de Birtouta, Khraïcia). Nous intervenons partout en Algérie et accompagnons aussi des clients à l’international.',
      'In Algiers (Route de Birtouta, Khraïcia). We work everywhere in Algeria and also support international clients.',
      'في الجزائر العاصمة (طريق بيرتوتة، خرايسية). نعمل في كل أنحاء الجزائر ونرافق أيضًا عملاء دوليين.',
      'In Algier (Route de Birtouta, Khraïcia). Wir arbeiten in ganz Algerien und begleiten auch internationale Kunden.',
    ),
  },
  {
    q: l('Combien coûte un projet ?', 'How much does a project cost?', 'كم تكلفة المشروع؟', 'Was kostet ein Projekt?'),
    a: l(
      'Chaque projet est chiffré sur mesure, selon les quantités, les matériaux et les délais. Le devis est gratuit et envoyé sous 24 à 48 h.',
      'Every project is priced to measure, based on quantities, materials and deadlines. Quotes are free and sent within 24–48 hours.',
      'يُسعَّر كل مشروع حسب الطلب، وفق الكميات والمواد والآجال. عرض السعر مجاني ويُرسل خلال 24 إلى 48 ساعة.',
      'Jedes Projekt wird individuell kalkuliert, nach Menge, Material und Termin. Angebote sind kostenlos und kommen innerhalb von 24–48 Stunden.',
    ),
  },
  {
    q: l('Quels sont vos délais ?', 'What are your lead times?', 'ما هي آجالكم؟', 'Wie schnell liefern Sie?'),
    a: l(
      'Ils dépendent du projet. Nous savons aussi travailler dans l’urgence : pour Astoria, les murs d’un stand ont été habillés en moins de 12 heures.',
      'They depend on the project. We can also work in a rush: for Astoria, a stand’s walls were dressed in under 12 hours.',
      'تعتمد على المشروع. ونعرف كذلك العمل في الحالات المستعجلة: بالنسبة لـ Astoria، كُسيت جدران جناح في أقل من 12 ساعة.',
      'Das hängt vom Projekt ab. Wir können auch eilig: Für Astoria wurden die Wände eines Stands in unter 12 Stunden gestaltet.',
    ),
  },
  {
    q: l('Imprimez-vous vous-mêmes ?', 'Do you print in-house?', 'هل تطبعون بأنفسكم؟', 'Drucken Sie selbst?'),
    a: l(
      'Nous pilotons la production avec un réseau d’ateliers et de partenaires sélectionnés, et contrôlons la qualité à chaque étape. Vous avez un seul interlocuteur.',
      'We run production with a network of selected workshops and partners, and check quality at every step. You deal with a single contact.',
      'ندير الإنتاج مع شبكة من الورشات والشركاء المختارين ونراقب الجودة في كل مرحلة. تتعامل مع محاور واحد.',
      'Wir steuern die Produktion mit einem Netzwerk ausgewählter Werkstätten und Partner und prüfen die Qualität in jedem Schritt. Sie haben einen einzigen Ansprechpartner.',
    ),
  },
  {
    q: l('Pouvez-vous imprimer à partir de mes fichiers ?', 'Can you print from my files?', 'هل يمكنكم الطباعة من ملفاتي؟', 'Können Sie meine Dateien drucken?'),
    a: l(
      'Oui. Nous vérifions et ajustons vos fichiers avant impression. Nous pouvons aussi concevoir les visuels pour vous.',
      'Yes. We check and adjust your files before printing. We can also design the visuals for you.',
      'نعم. نفحص ملفاتك ونعدّلها قبل الطباعة، ويمكننا أيضًا تصميم المرئيات لك.',
      'Ja. Wir prüfen und passen Ihre Dateien vor dem Druck an. Wir können die Visuals auch für Sie gestalten.',
    ),
  },
  {
    q: l('Travaillez-vous avec des clients à l’étranger ?', 'Do you work with clients abroad?', 'هل تعملون مع عملاء في الخارج؟', 'Arbeiten Sie mit Kunden im Ausland?'),
    a: l(
      'Oui. Pour la Jugendsession de Schwyz, en Suisse, nous avons conçu et imprimé le photowall et les supports à Alger, puis tout expédié.',
      'Yes. For the Jugendsession in Schwyz, Switzerland, we designed and printed the photo wall and materials in Algiers, then shipped everything.',
      'نعم. بالنسبة لـ Jugendsession في شفيتس بسويسرا، صممنا وطبعنا جدار الصور والمطبوعات في الجزائر ثم شحنّا كل شيء.',
      'Ja. Für die Jugendsession in Schwyz (Schweiz) haben wir Fotowand und Materialien in Algier gestaltet, gedruckt und verschickt.',
    ),
  },
  {
    q: l('Dans quelles langues travaillez-vous ?', 'Which languages do you work in?', 'بأي لغات تعملون؟', 'In welchen Sprachen arbeiten Sie?'),
    a: l('Français, arabe, anglais et allemand.', 'French, Arabic, English and German.', 'الفرنسية والعربية والإنجليزية والألمانية.', 'Französisch, Arabisch, Englisch und Deutsch.'),
  },
  {
    q: l('Comment vous contacter le plus vite ?', 'What is the fastest way to reach you?', 'ما أسرع طريقة للتواصل معكم؟', 'Wie erreiche ich Sie am schnellsten?'),
    a: l(
      'Par WhatsApp ou téléphone au +213 667 96 97 58, ou via le formulaire de devis.',
      'By WhatsApp or phone on +213 667 96 97 58, or through the quote form.',
      'عبر واتساب أو الهاتف على الرقم ‎+213 667 96 97 58، أو من خلال استمارة طلب السعر.',
      'Per WhatsApp oder Telefon unter +213 667 96 97 58 oder über das Angebotsformular.',
    ),
  },
  {
    q: l('Pouvez-vous aussi créer le design ?', 'Can you also create the design?', 'هل تقومون بالتصميم أيضًا؟', 'Können Sie auch das Design erstellen?'),
    a: l(
      'Oui : identité visuelle, supports print, stands, contenus. Nous pouvons aussi partir de votre charte ou de vos fichiers existants.',
      'Yes: visual identity, print materials, stands, content. We can also start from your brand guidelines or existing files.',
      'نعم: الهوية البصرية، المطبوعات، الأجنحة، المحتوى. ويمكننا أيضًا الانطلاق من ميثاقك البصري أو ملفاتك الحالية.',
      'Ja: visuelle Identität, Drucksachen, Messestände, Inhalte. Wir können auch von Ihrem Corporate Design oder vorhandenen Dateien ausgehen.',
    ),
  },
  {
    q: l('Quels fichiers dois-je fournir ?', 'Which files should I send?', 'ما الملفات التي يجب أن أرسلها؟', 'Welche Dateien soll ich schicken?'),
    a: l(
      'Idéalement un PDF ou un fichier vectoriel (AI, EPS, SVG) en CMJN avec fonds perdus. Si vous n’avez qu’un logo ou une image, envoyez-les : nous vérifions et préparons les fichiers pour l’impression.',
      'Ideally a PDF or vector file (AI, EPS, SVG) in CMYK with bleed. If you only have a logo or an image, send it: we check and prepare the files for print.',
      'يُفضّل ملف PDF أو ملف فيكتور (AI، EPS، SVG) بنظام CMYK مع هوامش القص. إذا كان لديك شعار أو صورة فقط، أرسلها: نتحقق منها ونجهّز الملفات للطباعة.',
      'Idealerweise ein PDF oder eine Vektordatei (AI, EPS, SVG) in CMYK mit Beschnitt. Wenn Sie nur ein Logo oder ein Bild haben, schicken Sie es: Wir prüfen und bereiten die Dateien für den Druck vor.',
    ),
  },
  {
    q: l('Vais-je valider avant la production ?', 'Will I approve before production?', 'هل أوافق قبل بدء الإنتاج؟', 'Gebe ich vor der Produktion frei?'),
    a: l(
      'Oui. Vous recevez la maquette finale à valider avant le lancement de la production.',
      'Yes. You receive the final proof to approve before production starts.',
      'نعم. تستلم النموذج النهائي للموافقة عليه قبل انطلاق الإنتاج.',
      'Ja. Sie erhalten den finalen Entwurf zur Freigabe, bevor die Produktion startet.',
    ),
  },
  {
    q: l('Y a-t-il une quantité minimum ?', 'Is there a minimum quantity?', 'هل هناك حد أدنى للكمية؟', 'Gibt es eine Mindestmenge?'),
    a: l(
      'Cela dépend de la technique. Le DTF et l’impression numérique conviennent aux petites séries ; la sérigraphie et l’offset deviennent intéressants sur de plus grandes quantités. Nous vous orientons selon votre besoin.',
      'It depends on the technique. DTF and digital printing suit short runs; screen printing and offset pay off on larger quantities. We guide you based on your need.',
      'يعتمد ذلك على التقنية. تناسب طباعة DTF والطباعة الرقمية الكميات الصغيرة، بينما تصبح الطباعة بالشاشة والأوفست مجدية في الكميات الكبيرة. نوجّهك حسب احتياجك.',
      'Das hängt von der Technik ab. DTF und Digitaldruck eignen sich für Kleinserien; Siebdruck und Offset lohnen sich bei größeren Mengen. Wir beraten Sie je nach Bedarf.',
    ),
  },
  {
    q: l('Assurez-vous la pose sur site ?', 'Do you handle on-site installation?', 'هل تتكفلون بالتركيب في الموقع؟', 'Übernehmen Sie die Montage vor Ort?'),
    a: l(
      'Oui : habillage de stands, bâches, adhésifs et signalétique. Pour Astoria, nous avons habillé les murs du stand la nuit avant l’ouverture du salon.',
      'Yes: stand dressing, banners, vinyl and signage. For Astoria, we dressed the stand’s walls the night before the fair opened.',
      'نعم: تكسية الأجنحة، اللافتات، الملصقات واللوحات الإرشادية. بالنسبة لـ Astoria، كسونا جدران الجناح ليلة قبل افتتاح المعرض.',
      'Ja: Standgestaltung, Banner, Folien und Beschilderung. Für Astoria haben wir die Standwände in der Nacht vor Messebeginn gestaltet.',
    ),
  },
  {
    q: l('Intervenez-vous hors d’Alger ?', 'Do you work outside Algiers?', 'هل تعملون خارج الجزائر العاصمة؟', 'Arbeiten Sie auch außerhalb von Algier?'),
    a: l(
      'Oui, dans toutes les wilayas. Nous avons par exemple travaillé pour des projets à Djelfa et à Tiaret, et livré un projet jusqu’en Suisse.',
      'Yes, in every wilaya. For example, we have worked on projects in Djelfa and Tiaret, and delivered a project all the way to Switzerland.',
      'نعم، في جميع الولايات. عملنا مثلًا على مشاريع في الجلفة وتيارت، وأوصلنا مشروعًا حتى سويسرا.',
      'Ja, in allen Wilayas. Wir haben zum Beispiel Projekte in Djelfa und Tiaret umgesetzt und ein Projekt bis in die Schweiz geliefert.',
    ),
  },
];
