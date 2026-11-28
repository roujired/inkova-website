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
];
