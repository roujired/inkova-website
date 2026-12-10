import { TRACKING_ON } from '../lib/analytics';
import { Link } from 'react-router';
import { PageShell, PageHero, Prose } from '../components/PageShell';
import Contact from '../sections/Contact';
import Process from '../sections/Process';
import { useLang, type Lang } from '../lib/i18n';
import { Faq } from './ServicePage';
import { FAQ } from '../data/faq';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_MAP_URL, CONTACT_PHONE, CONTACT_PHONE_TEL, INSTAGRAM_HANDLE, INSTAGRAM_URL, MANIFESTO, ACCENT_HEX, useNiches } from '../data/content';
import { Photo } from '../components/Media';
import { ClientStrip } from '../sections/HomeExtras';

/* ───────────────────────── About ───────────────────────── */

const ABOUT_X: Record<Lang, { areas: string; cta: string; captions: string[] }> = {
  fr: { areas: 'Nos 9 pôles', cta: 'Parlons de votre projet', captions: ['YUPA — Schwyz, Suisse', 'Astoria — ECSEL EXPO', 'Les Cahiers du Praticien — mise en page'] },
  en: { areas: 'Our 9 fields', cta: 'Let’s talk about your project', captions: ['YUPA — Schwyz, Switzerland', 'Astoria — ECSEL EXPO', 'Les Cahiers du Praticien — editorial layout'] },
  ar: { areas: 'أقطابنا التسعة', cta: 'لنتحدث عن مشروعك', captions: ['YUPA — شفيتس، سويسرا', 'Astoria — ECSEL EXPO', 'Les Cahiers du Praticien — الإخراج الفني'] },
  de: { areas: 'Unsere 9 Bereiche', cta: 'Sprechen wir über Ihr Projekt', captions: ['YUPA — Schwyz, Schweiz', 'Astoria — ECSEL EXPO', 'Les Cahiers du Praticien — Editorial-Layout'] },
};

const ABOUT_PHOTOS = [
  { slug: 'yupa-jugendsession-schwyz', src: 'backdrop-group' },
  { slug: 'astoria-ecsel-expo-2026', src: 'install-night' },
  { slug: 'les-cahiers-du-praticien-campus-diabete', src: 'magazine' },
];

const ABOUT: Record<Lang, { kicker: string; title: string; blocks: { h: string; p: string }[] }> = {
  fr: {
    kicker: 'À propos',
    title: 'UNE AGENCE QUI VA DE L’IDÉE JUSQU’À LA POSE.',
    blocks: [
      { h: 'Notre approche', p: 'Stratégie, création, production, installation : nous suivons chaque projet de bout en bout, avec un seul interlocuteur. C’est ce qui nous permet de tenir des délais serrés, comme habiller les murs d’un stand en moins de 12 heures.' },
      { h: 'Un réseau de partenaires', p: 'Pour l’impression et la fabrication, nous travaillons avec un réseau d’ateliers et de partenaires sélectionnés en Algérie. Nous choisissons la bonne technique et le bon matériau pour chaque projet, et nous contrôlons la qualité à chaque étape.' },
      { h: 'Partout en Algérie, et au-delà', p: 'Basés à Alger, nous intervenons dans toutes les wilayas et accompagnons aussi des clients à l’international, en français, en arabe, en anglais et en allemand.' },
      { h: 'Nos valeurs', p: 'Exigence sur la qualité, honnêteté sur ce que nous faisons, et une bonne dose de fun dans la façon de le faire.' },
    ],
  },
  en: {
    kicker: 'About',
    title: 'AN AGENCY THAT GOES FROM IDEA TO INSTALLATION.',
    blocks: [
      { h: 'Our approach', p: 'Strategy, creation, production, installation: we follow every project end to end, with a single point of contact. That is how we hold tight deadlines, like dressing a stand’s walls in under 12 hours.' },
      { h: 'A partner network', p: 'For printing and fabrication, we work with a network of selected workshops and partners in Algeria. We choose the right technique and material for each project, and we check quality at every step.' },
      { h: 'Across Algeria, and beyond', p: 'Based in Algiers, we work in every wilaya and also support international clients, in French, Arabic, English and German.' },
      { h: 'Our values', p: 'High standards on quality, honesty about what we do, and a good dose of fun in how we do it.' },
    ],
  },
  ar: {
    kicker: 'من نحن',
    title: 'وكالة ترافقك من الفكرة حتى التركيب.',
    blocks: [
      { h: 'مقاربتنا', p: 'استراتيجية، إبداع، إنتاج، تركيب: نتابع كل مشروع من بدايته إلى نهايته مع محاور واحد. هكذا نلتزم بالآجال الضيقة، مثل تكسية جدران جناح في أقل من 12 ساعة.' },
      { h: 'شبكة من الشركاء', p: 'في الطباعة والتصنيع، نعمل مع شبكة من الورشات والشركاء المختارين في الجزائر. نختار التقنية والمادة المناسبتين لكل مشروع ونراقب الجودة في كل مرحلة.' },
      { h: 'في كل الجزائر وخارجها', p: 'مقرنا في الجزائر العاصمة، ونعمل في جميع الولايات، كما نرافق عملاء على المستوى الدولي بالفرنسية والعربية والإنجليزية والألمانية.' },
      { h: 'قيمنا', p: 'الصرامة في الجودة، الصدق فيما نقوم به، وجرعة جيدة من المرح في طريقة إنجازه.' },
    ],
  },
  de: {
    kicker: 'Über uns',
    title: 'EINE AGENTUR VON DER IDEE BIS ZUR MONTAGE.',
    blocks: [
      { h: 'Unser Ansatz', p: 'Strategie, Kreation, Produktion, Montage: Wir begleiten jedes Projekt von Anfang bis Ende, mit einem einzigen Ansprechpartner. So halten wir auch enge Fristen – etwa die Wände eines Messestands in unter 12 Stunden zu gestalten.' },
      { h: 'Ein Partnernetzwerk', p: 'Für Druck und Fertigung arbeiten wir mit einem Netzwerk ausgewählter Werkstätten und Partner in Algerien. Wir wählen für jedes Projekt die passende Technik und das passende Material und prüfen die Qualität in jedem Schritt.' },
      { h: 'In ganz Algerien und darüber hinaus', p: 'Von Algier aus arbeiten wir in allen Wilayas und begleiten auch internationale Kunden – auf Französisch, Arabisch, Englisch und Deutsch.' },
      { h: 'Unsere Werte', p: 'Hohe Ansprüche an Qualität, Ehrlichkeit über das, was wir tun, und eine gute Portion Spaß dabei.' },
    ],
  },
};

export function AboutPage() {
  const { lang, href } = useLang();
  const c = ABOUT[lang];
  const x = ABOUT_X[lang];
  const niches = useNiches();
  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={MANIFESTO[lang]} accent="#FFED00" />
      <section className="bg-ink-black pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 sm:grid-cols-3">
          {ABOUT_PHOTOS.map((p, i) => (
            <figure key={p.slug} className={i === 1 ? 'sm:translate-y-10' : ''}>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <Photo slug={p.slug} src={p.src} alt={x.captions[i]} sizes="(max-width: 640px) 100vw, 33vw" />
              </div>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{x.captions[i]}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px px-6 py-20 md:grid-cols-2 md:py-28">
          {c.blocks.map((b, i) => (
            <article key={b.h} className="border-t border-black/10 py-10 md:pe-12">
              <span className="font-display text-sm text-black/30">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-3 font-display text-2xl md:text-3xl">{b.h}</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-black/70">{b.p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-ink-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">{x.areas}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {niches.map((n) => (
              <li key={n.key}>
                <Link to={href(n.key)} data-cursor className="inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/85 transition-colors hover:border-white">
                  <span className="h-2 w-2 rounded-full" style={{ background: ACCENT_HEX[n.accent] }} />
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClientStrip />
      <Process />
      <section className="bg-ink-black px-6 py-20 text-center text-white">
        <Link to={href('quote')} data-cursor className="inline-block rounded-full bg-ink-blue px-9 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-ink-magenta">
          {x.cta}
        </Link>
      </section>
    </PageShell>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

const CONTACT: Record<Lang, { kicker: string; title: string; intro: string }> = {
  fr: { kicker: 'Contact', title: 'PARLONS DE VOTRE PROCHAIN PROJET.', intro: 'Appel, WhatsApp, e-mail ou formulaire : choisissez le canal qui vous arrange. Nous répondons sous 24 à 48 h.' },
  en: { kicker: 'Contact', title: 'LET’S TALK ABOUT YOUR NEXT PROJECT.', intro: 'Call, WhatsApp, email or form: pick the channel that suits you. We reply within 24–48 hours.' },
  ar: { kicker: 'اتصل بنا', title: 'لنتحدث عن مشروعك القادم.', intro: 'اتصال، واتساب، بريد إلكتروني أو استمارة: اختر القناة التي تناسبك. نرد خلال 24 إلى 48 ساعة.' },
  de: { kicker: 'Kontakt', title: 'SPRECHEN WIR ÜBER IHR NÄCHSTES PROJEKT.', intro: 'Anruf, WhatsApp, E-Mail oder Formular: Wählen Sie den Kanal, der Ihnen passt. Wir antworten innerhalb von 24–48 Stunden.' },
};

const QUICK: Record<Lang, { call: string; wa: string; mail: string; ig: string; map: string; open: string }> = {
  fr: { call: 'Appeler', wa: 'WhatsApp', mail: 'E-mail', ig: 'Instagram', map: 'Nous trouver', open: 'Ouvrir dans Google Maps' },
  en: { call: 'Call', wa: 'WhatsApp', mail: 'Email', ig: 'Instagram', map: 'Find us', open: 'Open in Google Maps' },
  ar: { call: 'اتصل', wa: 'واتساب', mail: 'البريد الإلكتروني', ig: 'إنستغرام', map: 'موقعنا', open: 'افتح في خرائط Google' },
  de: { call: 'Anrufen', wa: 'WhatsApp', mail: 'E-Mail', ig: 'Instagram', map: 'So finden Sie uns', open: 'In Google Maps öffnen' },
};

export function ContactPage() {
  const { lang } = useLang();
  const c = CONTACT[lang];
  const q = QUICK[lang];
  const cards = [
    { label: q.call, value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE_TEL}`, color: '#009FE3', ext: false },
    { label: q.wa, value: '+213 667 96 97 58', href: 'https://wa.me/213667969758', color: '#25D366', ext: true },
    { label: q.mail, value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, color: '#E5007D', ext: false },
    { label: q.ig, value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL, color: '#FFED00', ext: true },
  ];
  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={c.intro} accent="#009FE3" />
      <section className="bg-ink-black pb-20 text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((k) => (
            <li key={k.label}>
              <a
                href={k.href}
                {...(k.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
                data-cursor
                className="group block rounded-2xl border border-white/10 p-6 transition-colors hover:border-white/40"
              >
                <span className="block h-1.5 w-10 rounded-full" style={{ background: k.color }} />
                <span className="mt-5 block font-display text-xl">{k.label}</span>
                <span className="mt-1 block truncate text-sm text-white/60" dir="ltr">{k.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Contact />
      <section className="bg-ink-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">{q.map}</p>
              <p className="mt-3 text-lg font-semibold">{CONTACT_ADDRESS}</p>
            </div>
            <a href={CONTACT_MAP_URL} target="_blank" rel="noreferrer" data-cursor className="rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:border-white">
              {q.open}
            </a>
          </div>
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 md:aspect-[21/9]">
            <iframe
              title={q.map}
              src="https://www.google.com/maps?q=INKOVA%20Communication%4036.6630265%2C2.9873287&ll=36.6630265,2.9873287&z=17&output=embed"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/* ───────────────────────── Legal ───────────────────────── */

const LEGAL: Record<Lang, { title: string; editor: string; contact: string; host: string; ip: string; ipText: string }> = {
  fr: { title: 'MENTIONS LÉGALES', editor: 'Éditeur du site', contact: 'Contact', host: 'Hébergement', ip: 'Propriété intellectuelle', ipText: 'Les textes, visuels et le logo de ce site appartiennent à INKOVA Communication. Les visuels de projets clients restent la propriété de leurs titulaires. Toute reproduction sans autorisation est interdite.' },
  en: { title: 'LEGAL NOTICE', editor: 'Site publisher', contact: 'Contact', host: 'Hosting', ip: 'Intellectual property', ipText: 'The text, visuals and logo of this site belong to INKOVA Communication. Client project visuals remain the property of their owners. Any reproduction without permission is prohibited.' },
  ar: { title: 'الإشعار القانوني', editor: 'ناشر الموقع', contact: 'الاتصال', host: 'الاستضافة', ip: 'الملكية الفكرية', ipText: 'نصوص هذا الموقع ومرئياته وشعاره ملك لـ INKOVA Communication، وتبقى مرئيات مشاريع العملاء ملكًا لأصحابها. يُمنع أي استنساخ دون إذن.' },
  de: { title: 'IMPRESSUM', editor: 'Herausgeber', contact: 'Kontakt', host: 'Hosting', ip: 'Geistiges Eigentum', ipText: 'Texte, Bilder und Logo dieser Website gehören INKOVA Communication. Bilder von Kundenprojekten bleiben Eigentum ihrer Inhaber. Jede Vervielfältigung ohne Genehmigung ist untersagt.' },
};

export function LegalPage() {
  const { lang } = useLang();
  const c = LEGAL[lang];
  return (
    <PageShell>
      <PageHero kicker="INKOVA" title={c.title} />
      <Prose>
        <h2>{c.editor}</h2>
        <p>
          INKOVA Communication
          <br />
          {CONTACT_ADDRESS}
        </p>
        <h2>{c.contact}</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <br />
          <a href={`tel:${CONTACT_PHONE_TEL}`} dir="ltr">{CONTACT_PHONE}</a>
        </p>
        <h2>{c.host}</h2>
        <p dir="ltr">Netlify, Inc., 101 2nd Street, Suite 575, San Francisco, CA 94105, USA — netlify.com</p>
        <h2>{c.ip}</h2>
        <p>{c.ipText}</p>
      </Prose>
    </PageShell>
  );
}

/* ───────────────────────── Privacy ───────────────────────── */

const PRIVACY: Record<Lang, { title: string; sections: { h: string; p: string }[] }> = {
  fr: {
    title: 'CONFIDENTIALITÉ',
    sections: [
      { h: 'Données collectées', p: 'Nous recevons uniquement les informations que vous nous transmettez volontairement (formulaire de contact ou de devis, e-mail, WhatsApp) : nom, société, coordonnées et description de votre projet.' },
      { h: 'Utilisation', p: 'Ces informations servent seulement à vous répondre et à préparer votre devis. Elles ne sont ni vendues ni cédées à des tiers. Les formulaires du site sont transmis par e-mail via le service Web3Forms.' },
      { h: 'Cookies', p: TRACKING_ON ? 'Avec votre accord (bandeau cookies), nous utilisons Google Analytics, Meta Pixel et Microsoft Clarity pour mesurer l’audience et nos publicités. Sans accord, aucun de ces outils n’est chargé. Vous pouvez changer d’avis à tout moment via « Gérer les cookies » en bas de page. La carte de la page Contact est fournie par Google Maps.' : 'Ce site n’utilise pas de cookies publicitaires ou de mesure d’audience à ce jour. La carte de la page Contact est fournie par Google Maps. Si nous ajoutons des outils de mesure, un bandeau vous demandera votre accord au préalable.' },
      { h: 'Vos droits', p: 'Vous pouvez demander l’accès, la correction ou la suppression de vos données en écrivant à inkovacommunication@gmail.com.' },
    ],
  },
  en: {
    title: 'PRIVACY',
    sections: [
      { h: 'Data we collect', p: 'We only receive the information you choose to send us (contact or quote form, email, WhatsApp): name, company, contact details and a description of your project.' },
      { h: 'How we use it', p: 'This information is only used to reply to you and prepare your quote. It is never sold or passed on to third parties. Site forms are delivered by email through the Web3Forms service.' },
      { h: 'Cookies', p: TRACKING_ON ? 'With your consent (cookie banner), we use Google Analytics, Meta Pixel and Microsoft Clarity to measure traffic and our advertising. Without consent, none of these tools is loaded. You can change your choice at any time via “Cookie settings” at the bottom of the page. The map on the Contact page is provided by Google Maps.' : 'This site currently uses no advertising or analytics cookies. The map on the Contact page is provided by Google Maps. If we add analytics tools, a banner will ask for your consent first.' },
      { h: 'Your rights', p: 'You can ask to access, correct or delete your data by writing to inkovacommunication@gmail.com.' },
    ],
  },
  ar: {
    title: 'الخصوصية',
    sections: [
      { h: 'البيانات التي نجمعها', p: 'لا نتلقى سوى المعلومات التي ترسلها إلينا طوعًا (استمارة الاتصال أو طلب السعر، البريد الإلكتروني، واتساب): الاسم، المؤسسة، معلومات الاتصال ووصف مشروعك.' },
      { h: 'الاستخدام', p: 'تُستخدم هذه المعلومات فقط للرد عليك وإعداد عرض السعر. لا تُباع ولا تُنقل إلى أي طرف ثالث. تُرسل استمارات الموقع بالبريد الإلكتروني عبر خدمة Web3Forms.' },
      { h: 'ملفات تعريف الارتباط', p: TRACKING_ON ? 'بعد موافقتك (شريط ملفات تعريف الارتباط)، نستخدم Google Analytics وMeta Pixel وMicrosoft Clarity لقياس الزيارات وإعلاناتنا. بدون موافقتك، لا يتم تحميل أي من هذه الأدوات. يمكنك تغيير اختيارك في أي وقت عبر «إعدادات ملفات تعريف الارتباط» أسفل الصفحة. الخريطة في صفحة الاتصال مقدمة من خرائط Google.' : 'لا يستخدم هذا الموقع حاليًا ملفات تعريف ارتباط إعلانية أو لقياس الجمهور. الخريطة في صفحة الاتصال مقدمة من خرائط Google. إذا أضفنا أدوات قياس، سيطلب منك شريط موافقتك مسبقًا.' },
      { h: 'حقوقك', p: 'يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر الكتابة إلى inkovacommunication@gmail.com.' },
    ],
  },
  de: {
    title: 'DATENSCHUTZ',
    sections: [
      { h: 'Erhobene Daten', p: 'Wir erhalten nur die Informationen, die Sie uns freiwillig senden (Kontakt- oder Angebotsformular, E-Mail, WhatsApp): Name, Unternehmen, Kontaktdaten und eine Beschreibung Ihres Projekts.' },
      { h: 'Verwendung', p: 'Diese Informationen dienen ausschließlich dazu, Ihnen zu antworten und Ihr Angebot vorzubereiten. Sie werden weder verkauft noch an Dritte weitergegeben. Die Formulare der Website werden über den Dienst Web3Forms per E-Mail zugestellt.' },
      { h: 'Cookies', p: TRACKING_ON ? 'Mit Ihrer Zustimmung (Cookie-Banner) nutzen wir Google Analytics, Meta Pixel und Microsoft Clarity, um Besuche und unsere Werbung zu messen. Ohne Zustimmung wird keines dieser Tools geladen. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern. Die Karte auf der Kontaktseite stammt von Google Maps.' : 'Diese Website verwendet derzeit keine Werbe- oder Analyse-Cookies. Die Karte auf der Kontaktseite stammt von Google Maps. Sollten wir Analyse-Tools hinzufügen, fragt Sie ein Banner vorher nach Ihrer Zustimmung.' },
      { h: 'Ihre Rechte', p: 'Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen, indem Sie an inkovacommunication@gmail.com schreiben.' },
    ],
  },
};

export function PrivacyPage() {
  const { lang } = useLang();
  const c = PRIVACY[lang];
  return (
    <PageShell>
      <PageHero kicker="INKOVA" title={c.title} />
      <Prose>
        {c.sections.map((s) => (
          <div key={s.h}>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
          </div>
        ))}
      </Prose>
    </PageShell>
  );
}

/* ───────────────────────── 404 ───────────────────────── */

export function NotFoundPage() {
  const { t, href } = useLang();
  return (
    <PageShell>
      <PageHero kicker="404" title={t.nf_title} intro={t.nf_sub} accent="#E5007D">
        <Link
          to={href('home')}
          className="mt-10 inline-block rounded-full bg-ink-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white hover:bg-ink-magenta"
        >
          {t.back_home}
        </Link>
      </PageHero>
    </PageShell>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

const FAQ_COPY: Record<Lang, { title: string; intro: string; more: string }> = {
  fr: { title: 'QUESTIONS FRÉQUENTES.', intro: 'Délais, devis, impression, livraison : les réponses courtes aux questions qu’on nous pose le plus.', more: 'Une autre question ? Écrivez-nous sur WhatsApp.' },
  en: { title: 'FREQUENTLY ASKED QUESTIONS.', intro: 'Lead times, quotes, printing, delivery: short answers to the questions we hear most.', more: 'Another question? Message us on WhatsApp.' },
  ar: { title: 'أسئلة شائعة.', intro: 'الآجال، عروض الأسعار، الطباعة، التوصيل: إجابات قصيرة عن أكثر الأسئلة التي تصلنا.', more: 'لديك سؤال آخر؟ راسلنا على واتساب.' },
  de: { title: 'HÄUFIGE FRAGEN.', intro: 'Lieferzeiten, Angebote, Druck, Versand: kurze Antworten auf die häufigsten Fragen.', more: 'Noch eine Frage? Schreiben Sie uns auf WhatsApp.' },
};

export function FaqPage() {
  const { lang } = useLang();
  const c = FAQ_COPY[lang];
  return (
    <PageShell>
      <PageHero kicker="FAQ" title={c.title} intro={c.intro} accent="#009FE3" />
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
          <Faq items={FAQ} />
          <a
            href="https://wa.me/213667969758"
            target="_blank"
            rel="noreferrer"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-black"
            data-cursor
          >
            {c.more}
          </a>
        </div>
      </section>
    </PageShell>
  );
}
