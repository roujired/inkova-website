import { Link } from 'react-router';
import { PageShell, PageHero, Prose } from '../components/PageShell';
import Contact from '../sections/Contact';
import Process from '../sections/Process';
import { useLang, type Lang } from '../lib/i18n';
import { Faq } from './ServicePage';
import { FAQ } from '../data/faq';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, MANIFESTO } from '../data/content';

/* ───────────────────────── About ───────────────────────── */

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
  const { lang } = useLang();
  const c = ABOUT[lang];
  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={MANIFESTO[lang]} accent="#FAE926" />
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
      <Process />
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

export function ContactPage() {
  const { lang } = useLang();
  const c = CONTACT[lang];
  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={c.intro} accent="#0391D1" />
      <Contact />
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
        <p dir="ltr">Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA — vercel.com</p>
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
      { h: 'Utilisation', p: 'Ces informations servent seulement à vous répondre et à préparer votre devis. Elles ne sont ni vendues ni cédées à des tiers.' },
      { h: 'Cookies', p: 'Ce site n’utilise pas de cookies publicitaires ou de mesure d’audience à ce jour. Si nous en ajoutons, un bandeau vous demandera votre accord au préalable.' },
      { h: 'Vos droits', p: 'Vous pouvez demander l’accès, la correction ou la suppression de vos données en écrivant à inkovacommunication@gmail.com.' },
    ],
  },
  en: {
    title: 'PRIVACY',
    sections: [
      { h: 'Data we collect', p: 'We only receive the information you choose to send us (contact or quote form, email, WhatsApp): name, company, contact details and a description of your project.' },
      { h: 'How we use it', p: 'This information is only used to reply to you and prepare your quote. It is never sold or passed on to third parties.' },
      { h: 'Cookies', p: 'This site currently uses no advertising or analytics cookies. If we add any, a banner will ask for your consent first.' },
      { h: 'Your rights', p: 'You can ask to access, correct or delete your data by writing to inkovacommunication@gmail.com.' },
    ],
  },
  ar: {
    title: 'الخصوصية',
    sections: [
      { h: 'البيانات التي نجمعها', p: 'لا نتلقى سوى المعلومات التي ترسلها إلينا طوعًا (استمارة الاتصال أو طلب السعر، البريد الإلكتروني، واتساب): الاسم، المؤسسة، معلومات الاتصال ووصف مشروعك.' },
      { h: 'الاستخدام', p: 'تُستخدم هذه المعلومات فقط للرد عليك وإعداد عرض السعر. لا تُباع ولا تُنقل إلى أي طرف ثالث.' },
      { h: 'ملفات تعريف الارتباط', p: 'لا يستخدم هذا الموقع حاليًا ملفات تعريف ارتباط إعلانية أو لقياس الجمهور. إذا أضفناها، سيطلب منك شريط موافقتك مسبقًا.' },
      { h: 'حقوقك', p: 'يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر الكتابة إلى inkovacommunication@gmail.com.' },
    ],
  },
  de: {
    title: 'DATENSCHUTZ',
    sections: [
      { h: 'Erhobene Daten', p: 'Wir erhalten nur die Informationen, die Sie uns freiwillig senden (Kontakt- oder Angebotsformular, E-Mail, WhatsApp): Name, Unternehmen, Kontaktdaten und eine Beschreibung Ihres Projekts.' },
      { h: 'Verwendung', p: 'Diese Informationen dienen ausschließlich dazu, Ihnen zu antworten und Ihr Angebot vorzubereiten. Sie werden weder verkauft noch an Dritte weitergegeben.' },
      { h: 'Cookies', p: 'Diese Website verwendet derzeit keine Werbe- oder Analyse-Cookies. Sollten wir welche hinzufügen, fragt Sie ein Banner vorher nach Ihrer Zustimmung.' },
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
      <PageHero kicker="404" title={t.nf_title} intro={t.nf_sub} accent="#CB056C">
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
      <PageHero kicker="FAQ" title={c.title} intro={c.intro} accent="#0391D1" />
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
