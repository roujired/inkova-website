import type { Lang } from './i18n';

/** UI copy for the contact and quote forms (4 languages). */
export const FORM: Record<
  Lang,
  {
    name: string; fullName: string; company: string; email: string; phone: string; message: string; projectMsg: string;
    send: string; sendQuote: string; services: string; budget: string; timeline: string; tbd: string;
    timelines: string[]; required: string; thanks: string; thanksText: string; formKicker: string;
    heroSub: string; trust: [string, string][]; pillars: { title: string; desc: string }[];
    phoneLbl: string; address: string; backHome: string;
  }
> = {
  fr: {
    name: 'Nom *', fullName: 'Nom complet *', company: 'Société', email: 'Email *', phone: 'Téléphone', message: 'Votre message *',
    projectMsg: 'Parlez-nous de votre projet — contexte, objectifs, contraintes…',
    send: 'Envoyer le message', sendQuote: 'Envoyer ma demande', services: 'Quels services vous intéressent ?',
    budget: 'Budget estimé', timeline: 'Délai souhaité', tbd: 'À définir',
    timelines: ['Urgent (< 1 semaine)', '2 – 4 semaines', '1 – 3 mois'],
    required: '* champs obligatoires. L’envoi ouvre votre messagerie avec le message pré-rempli, à destination de',
    thanks: 'Merci !', thanksText: 'Votre messagerie devrait s’être ouverte avec votre demande pré-remplie. Il ne reste qu’à cliquer sur envoyer.',
    formKicker: 'Formulaire de devis',
    heroSub: 'Impression, événementiel, design, digital : décrivez votre besoin, nous revenons vers vous avec une proposition claire.',
    trust: [['7', 'pôles d’expertise'], ['FR · AR · EN · DE', 'langues'], ['Alger', 'toute l’Algérie & international']],
    pillars: [
      { title: 'Un seul interlocuteur', desc: 'Création, fichiers, production avec nos partenaires et pose : nous suivons chaque étape pour vous.' },
      { title: 'Le bon support', desc: 'Bâche, autocollant, PVC, textile, objets : nous vous orientons vers le matériau et la technique adaptés.' },
      { title: 'Réactifs', desc: 'Un brief, une idée, un doute : écrivez-nous ou passez par WhatsApp, nous vous répondons rapidement.' },
    ],
    phoneLbl: 'Téléphone', address: 'Adresse', backHome: 'Retour à l’accueil INKOVA',
  },
  en: {
    name: 'Name *', fullName: 'Full name *', company: 'Company', email: 'Email *', phone: 'Phone', message: 'Your message *',
    projectMsg: 'Tell us about your project — context, goals, constraints…',
    send: 'Send message', sendQuote: 'Send my request', services: 'Which services are you interested in?',
    budget: 'Estimated budget', timeline: 'Desired timeline', tbd: 'To be defined',
    timelines: ['Urgent (< 1 week)', '2 – 4 weeks', '1 – 3 months'],
    required: '* required fields. Sending opens your email app with the message pre-filled, addressed to',
    thanks: 'Thank you!', thanksText: 'Your email app should have opened with your request pre-filled. Just press send.',
    formKicker: 'Quote form',
    heroSub: 'Print, events, design, digital: describe what you need and we will come back with a clear proposal.',
    trust: [['7', 'fields of expertise'], ['FR · AR · EN · DE', 'languages'], ['Algiers', 'all of Algeria & abroad']],
    pillars: [
      { title: 'One point of contact', desc: 'Design, files, production with our partners and installation: we follow every step for you.' },
      { title: 'The right medium', desc: 'Banner, vinyl, PVC, textile, objects: we guide you to the right material and technique.' },
      { title: 'Responsive', desc: 'A brief, an idea, a doubt: email us or use WhatsApp, we reply quickly.' },
    ],
    phoneLbl: 'Phone', address: 'Address', backHome: 'Back to INKOVA home',
  },
  ar: {
    name: 'الاسم *', fullName: 'الاسم الكامل *', company: 'الشركة', email: 'البريد الإلكتروني *', phone: 'الهاتف', message: 'رسالتك *',
    projectMsg: 'حدّثنا عن مشروعك — السياق، الأهداف، القيود…',
    send: 'إرسال الرسالة', sendQuote: 'إرسال طلبي', services: 'ما الخدمات التي تهمك؟',
    budget: 'الميزانية التقديرية', timeline: 'المدة المطلوبة', tbd: 'تُحدَّد لاحقًا',
    timelines: ['مستعجل (أقل من أسبوع)', '2 – 4 أسابيع', '1 – 3 أشهر'],
    required: '* حقول إلزامية. يفتح الإرسال بريدك الإلكتروني مع رسالة جاهزة موجهة إلى',
    thanks: 'شكرًا!', thanksText: 'يُفترض أن بريدك الإلكتروني قد فُتح مع طلبك جاهزًا. ما عليك سوى الضغط على إرسال.',
    formKicker: 'استمارة عرض السعر',
    heroSub: 'طباعة، فعاليات، تصميم، رقمي: صف احتياجك وسنعود إليك بعرض واضح.',
    trust: [['7', 'أقطاب خبرة'], ['FR · AR · EN · DE', 'لغات'], ['الجزائر', 'كل الوطن والخارج']],
    pillars: [
      { title: 'محاور واحد', desc: 'التصميم، الملفات، الإنتاج مع شركائنا والتركيب: نتابع كل مرحلة نيابةً عنك.' },
      { title: 'الوسيط المناسب', desc: 'لافتات، ملصقات، PVC، ملابس، هدايا: نرشدك إلى المادة والتقنية المناسبتين.' },
      { title: 'سرعة الاستجابة', desc: 'فكرة أو سؤال: راسلنا أو تواصل عبر واتساب، نرد عليك بسرعة.' },
    ],
    phoneLbl: 'الهاتف', address: 'العنوان', backHome: 'العودة إلى الصفحة الرئيسية',
  },
  de: {
    name: 'Name *', fullName: 'Vollständiger Name *', company: 'Firma', email: 'E-Mail *', phone: 'Telefon', message: 'Ihre Nachricht *',
    projectMsg: 'Erzählen Sie uns von Ihrem Projekt — Kontext, Ziele, Vorgaben …',
    send: 'Nachricht senden', sendQuote: 'Anfrage senden', services: 'Welche Leistungen interessieren Sie?',
    budget: 'Geschätztes Budget', timeline: 'Gewünschter Zeitraum', tbd: 'Noch offen',
    timelines: ['Dringend (< 1 Woche)', '2 – 4 Wochen', '1 – 3 Monate'],
    required: '* Pflichtfelder. Beim Senden öffnet sich Ihr E-Mail-Programm mit der vorausgefüllten Nachricht an',
    thanks: 'Danke!', thanksText: 'Ihr E-Mail-Programm sollte sich mit Ihrer vorausgefüllten Anfrage geöffnet haben. Nur noch auf Senden klicken.',
    formKicker: 'Angebotsformular',
    heroSub: 'Druck, Events, Design, Digital: Beschreiben Sie Ihren Bedarf, wir melden uns mit einem klaren Vorschlag.',
    trust: [['7', 'Kompetenzbereiche'], ['FR · AR · EN · DE', 'Sprachen'], ['Algier', 'ganz Algerien & international']],
    pillars: [
      { title: 'Ein Ansprechpartner', desc: 'Gestaltung, Dateien, Produktion mit unseren Partnern und Montage: Wir begleiten jeden Schritt.' },
      { title: 'Das richtige Medium', desc: 'Banner, Folie, PVC, Textil, Werbeartikel: Wir empfehlen das passende Material und die Technik.' },
      { title: 'Schnelle Antwort', desc: 'Ein Briefing, eine Idee, eine Frage: Schreiben Sie uns per E-Mail oder WhatsApp.' },
    ],
    phoneLbl: 'Telefon', address: 'Adresse', backHome: 'Zurück zur INKOVA-Startseite',
  },
};
