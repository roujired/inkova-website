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
    intro: string; servicesShort: string; budgetOpt: string; sending: string; sentOk: string; error: string;
  }
> = {
  fr: {
    name: 'Nom *', fullName: 'Nom complet *', company: 'Société', email: 'Email *', phone: 'Téléphone', message: 'Votre message *',
    projectMsg: 'Parlez-nous de votre projet — contexte, objectifs, contraintes…',
    send: 'Envoyer le message', sendQuote: 'Envoyer ma demande', services: 'Quels services vous intéressent ?',
    budget: 'Budget estimé', timeline: 'Délai souhaité', tbd: 'À définir',
    timelines: ['Urgent (< 1 semaine)', '2 – 4 semaines', '1 – 3 mois'],
    required: '* champs obligatoires. Votre demande nous parvient directement à',
    thanks: 'Merci !', thanksText: 'Votre demande est bien arrivée. Nous revenons vers vous avec une proposition claire.',
    formKicker: 'Formulaire de devis',
    heroSub: 'Impression, événementiel, design, digital : décrivez votre besoin, nous revenons vers vous avec une proposition claire.',
    trust: [['9', 'pôles d’expertise'], ['FR · AR · EN · DE', 'langues'], ['Alger', 'toute l’Algérie & international']],
    pillars: [
      { title: 'Un seul interlocuteur', desc: 'Création, fichiers, production avec nos partenaires et pose : nous suivons chaque étape pour vous.' },
      { title: 'Le bon support', desc: 'Bâche, autocollant, PVC, textile, objets : nous vous orientons vers le matériau et la technique adaptés.' },
      { title: 'Réactifs', desc: 'Un brief, une idée, un doute : écrivez-nous ou passez par WhatsApp, nous vous répondons rapidement.' },
    ],
    phoneLbl: 'Téléphone', address: 'Adresse', backHome: 'Retour à l’accueil INKOVA',
    intro: 'Un brief, une idée, un simple doute sur un support d’impression : écrivez-nous, on répond vite (et avec le sourire).', servicesShort: 'Service(s) souhaité(s)', budgetOpt: 'Budget estimé (optionnel)', sending: 'Envoi…', sentOk: 'Message envoyé ! Nous revenons vers vous très vite.', error: 'L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp ou par e-mail.',
  },
  en: {
    name: 'Name *', fullName: 'Full name *', company: 'Company', email: 'Email *', phone: 'Phone', message: 'Your message *',
    projectMsg: 'Tell us about your project — context, goals, constraints…',
    send: 'Send message', sendQuote: 'Send my request', services: 'Which services are you interested in?',
    budget: 'Estimated budget', timeline: 'Desired timeline', tbd: 'To be defined',
    timelines: ['Urgent (< 1 week)', '2 – 4 weeks', '1 – 3 months'],
    required: '* required fields. Your request is sent directly to',
    thanks: 'Thank you!', thanksText: 'Your request has arrived. We will come back to you with a clear proposal.',
    formKicker: 'Quote form',
    heroSub: 'Print, events, design, digital: describe what you need and we will come back with a clear proposal.',
    trust: [['9', 'fields of expertise'], ['FR · AR · EN · DE', 'languages'], ['Algiers', 'all of Algeria & abroad']],
    pillars: [
      { title: 'One point of contact', desc: 'Design, files, production with our partners and installation: we follow every step for you.' },
      { title: 'The right medium', desc: 'Banner, vinyl, PVC, textile, objects: we guide you to the right material and technique.' },
      { title: 'Responsive', desc: 'A brief, an idea, a doubt: email us or use WhatsApp, we reply quickly.' },
    ],
    phoneLbl: 'Phone', address: 'Address', backHome: 'Back to INKOVA home',
    intro: 'A brief, an idea, a simple question about a print medium: write to us, we reply fast (and with a smile).', servicesShort: 'Service(s) needed', budgetOpt: 'Estimated budget (optional)', sending: 'Sending…', sentOk: 'Message sent! We will get back to you very soon.', error: 'Sending failed. Please try again or reach us on WhatsApp or by email.',
  },
  ar: {
    name: 'الاسم *', fullName: 'الاسم الكامل *', company: 'الشركة', email: 'البريد الإلكتروني *', phone: 'الهاتف', message: 'رسالتك *',
    projectMsg: 'حدّثنا عن مشروعك — السياق، الأهداف، القيود…',
    send: 'إرسال الرسالة', sendQuote: 'إرسال طلبي', services: 'ما الخدمات التي تهمك؟',
    budget: 'الميزانية التقديرية', timeline: 'المدة المطلوبة', tbd: 'تُحدَّد لاحقًا',
    timelines: ['مستعجل (أقل من أسبوع)', '2 – 4 أسابيع', '1 – 3 أشهر'],
    required: '* حقول إلزامية. يصلنا طلبك مباشرة على',
    thanks: 'شكرًا!', thanksText: 'وصلنا طلبك. سنعود إليك بعرض واضح.',
    formKicker: 'استمارة عرض السعر',
    heroSub: 'طباعة، فعاليات، تصميم، رقمي: صف احتياجك وسنعود إليك بعرض واضح.',
    trust: [['9', 'أقطاب خبرة'], ['FR · AR · EN · DE', 'لغات'], ['الجزائر', 'كل الوطن والخارج']],
    pillars: [
      { title: 'محاور واحد', desc: 'التصميم، الملفات، الإنتاج مع شركائنا والتركيب: نتابع كل مرحلة نيابةً عنك.' },
      { title: 'الوسيط المناسب', desc: 'لافتات، ملصقات، PVC، ملابس، هدايا: نرشدك إلى المادة والتقنية المناسبتين.' },
      { title: 'سرعة الاستجابة', desc: 'فكرة أو سؤال: راسلنا أو تواصل عبر واتساب، نرد عليك بسرعة.' },
    ],
    phoneLbl: 'الهاتف', address: 'العنوان', backHome: 'العودة إلى الصفحة الرئيسية',
    intro: 'فكرة، موجز، أو سؤال بسيط عن وسيط طباعة: راسلنا، نرد بسرعة (وبابتسامة).', servicesShort: 'الخدمات المطلوبة', budgetOpt: 'الميزانية التقديرية (اختياري)', sending: 'جارٍ الإرسال…', sentOk: 'تم إرسال رسالتك! سنعود إليك قريبًا جدًا.', error: 'تعذّر الإرسال. أعد المحاولة أو تواصل معنا عبر واتساب أو البريد الإلكتروني.',
  },
  de: {
    name: 'Name *', fullName: 'Vollständiger Name *', company: 'Firma', email: 'E-Mail *', phone: 'Telefon', message: 'Ihre Nachricht *',
    projectMsg: 'Erzählen Sie uns von Ihrem Projekt — Kontext, Ziele, Vorgaben …',
    send: 'Nachricht senden', sendQuote: 'Anfrage senden', services: 'Welche Leistungen interessieren Sie?',
    budget: 'Geschätztes Budget', timeline: 'Gewünschter Zeitraum', tbd: 'Noch offen',
    timelines: ['Dringend (< 1 Woche)', '2 – 4 Wochen', '1 – 3 Monate'],
    required: '* Pflichtfelder. Ihre Anfrage geht direkt an',
    thanks: 'Danke!', thanksText: 'Ihre Anfrage ist eingegangen. Wir melden uns mit einem klaren Vorschlag.',
    formKicker: 'Angebotsformular',
    heroSub: 'Druck, Events, Design, Digital: Beschreiben Sie Ihren Bedarf, wir melden uns mit einem klaren Vorschlag.',
    trust: [['9', 'Kompetenzbereiche'], ['FR · AR · EN · DE', 'Sprachen'], ['Algier', 'ganz Algerien & international']],
    pillars: [
      { title: 'Ein Ansprechpartner', desc: 'Gestaltung, Dateien, Produktion mit unseren Partnern und Montage: Wir begleiten jeden Schritt.' },
      { title: 'Das richtige Medium', desc: 'Banner, Folie, PVC, Textil, Werbeartikel: Wir empfehlen das passende Material und die Technik.' },
      { title: 'Schnelle Antwort', desc: 'Ein Briefing, eine Idee, eine Frage: Schreiben Sie uns per E-Mail oder WhatsApp.' },
    ],
    phoneLbl: 'Telefon', address: 'Adresse', backHome: 'Zurück zur INKOVA-Startseite',
    intro: 'Ein Briefing, eine Idee, eine Frage zu einem Druckmedium: Schreiben Sie uns, wir antworten schnell (und mit einem Lächeln).', servicesShort: 'Gewünschte Leistung(en)', budgetOpt: 'Geschätztes Budget (optional)', sending: 'Wird gesendet …', sentOk: 'Nachricht gesendet! Wir melden uns sehr bald.', error: 'Senden fehlgeschlagen. Bitte erneut versuchen oder per WhatsApp oder E-Mail melden.',
  },
};
