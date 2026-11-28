import { motion } from 'framer-motion';
import { Photo } from '../components/Media';
import { useLang, type Lang } from '../lib/i18n';

/**
 * "Why Inkova" — strengths backed by real projects only (accuracy rule:
 * no figures, no in-house production claims).
 */
const C: Record<Lang, { kicker: string; t1: string; hl: string; t2: string; caption: string; items: { title: string; text: string }[] }> = {
  fr: {
    kicker: 'Pourquoi Inkova',
    t1: 'DE L’IDÉE',
    hl: 'AU TERRAIN,',
    t2: 'SANS PERDRE LE FIL.',
    caption: 'Astoria — installation de nuit avant l’ouverture du salon.',
    items: [
      { title: 'Un seul interlocuteur', text: 'Création, fichiers d’impression, production avec nos partenaires et pose : nous suivons chaque étape pour vous.' },
      { title: 'Réactifs dans l’urgence', text: 'Pour Astoria, les murs d’un stand ont été habillés en moins de 12 heures, la nuit avant l’ouverture.' },
      { title: 'Au-delà des frontières', text: 'Le photowall de YUPA a été conçu et imprimé en Algérie, puis installé en Suisse.' },
      { title: 'Quatre langues', text: 'Français, arabe, anglais, allemand : vos supports et contenus dans la langue de votre public.' },
    ],
  },
  en: {
    kicker: 'Why Inkova',
    t1: 'FROM IDEA',
    hl: 'TO THE FLOOR,',
    t2: 'WITHOUT LOSING THE THREAD.',
    caption: 'Astoria — overnight install before the fair opened.',
    items: [
      { title: 'One point of contact', text: 'Design, print-ready files, production with our partners and installation: we follow every step for you.' },
      { title: 'Fast under pressure', text: 'For Astoria, a stand’s walls were dressed in under 12 hours, the night before opening.' },
      { title: 'Across borders', text: 'YUPA’s photo wall was designed and printed in Algeria, then installed in Switzerland.' },
      { title: 'Four languages', text: 'French, Arabic, English, German: your materials and content in your audience’s language.' },
    ],
  },
  ar: {
    kicker: 'لماذا إنكوفا',
    t1: 'من الفكرة',
    hl: 'إلى الميدان،',
    t2: 'دون أن يضيع الخيط.',
    caption: 'Astoria — تركيب ليلي قبل افتتاح المعرض.',
    items: [
      { title: 'محاور واحد', text: 'التصميم، ملفات الطباعة، الإنتاج مع شركائنا والتركيب: نتابع كل مرحلة نيابةً عنك.' },
      { title: 'سرعة عند الاستعجال', text: 'بالنسبة لـ Astoria، كُسيت جدران جناح في أقل من 12 ساعة، ليلة قبل الافتتاح.' },
      { title: 'خارج الحدود', text: 'جدار صور YUPA صُمّم وطُبع في الجزائر ثم رُكّب في سويسرا.' },
      { title: 'أربع لغات', text: 'الفرنسية، العربية، الإنجليزية، الألمانية: موادك ومحتواك بلغة جمهورك.' },
    ],
  },
  de: {
    kicker: 'Warum Inkova',
    t1: 'VON DER IDEE',
    hl: 'BIS VOR ORT,',
    t2: 'OHNE DEN FADEN ZU VERLIEREN.',
    caption: 'Astoria — Montage in der Nacht vor Messebeginn.',
    items: [
      { title: 'Ein Ansprechpartner', text: 'Gestaltung, Druckdaten, Produktion mit unseren Partnern und Montage: Wir begleiten jeden Schritt für Sie.' },
      { title: 'Schnell, wenn es eilt', text: 'Für Astoria wurden die Wände eines Stands in unter 12 Stunden gestaltet, in der Nacht vor der Eröffnung.' },
      { title: 'Über Grenzen hinweg', text: 'Die Fotowand für YUPA wurde in Algerien gestaltet und gedruckt und in der Schweiz aufgebaut.' },
      { title: 'Vier Sprachen', text: 'Französisch, Arabisch, Englisch, Deutsch: Ihre Materialien und Inhalte in der Sprache Ihres Publikums.' },
    ],
  },
};

const DOTS = ['bg-ink-blue', 'bg-ink-yellow', 'bg-ink-magenta', 'bg-white'];

export default function WhyInkova() {
  const { lang } = useLang();
  const c = C[lang];
  return (
    <section id="why" className="relative overflow-hidden bg-ink-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-16 flex items-center gap-4">
          <span className="h-[2px] w-12 bg-ink-blue" />
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-white/60">{c.kicker}</span>
        </div>
        <h2 className="max-w-5xl font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 5.2vw, 4.4rem)' }}>
          {c.t1} <span className="text-ink-yellow">{c.hl}</span> {c.t2}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-1 content-start gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {c.items.map((it, i) => (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-white/15 pt-6"
              >
                <span className={`mb-5 block h-3 w-3 rounded-full ${DOTS[i]}`} />
                <h3 className="font-display text-xl">{it.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{it.text}</p>
              </motion.div>
            ))}
          </div>
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo slug="astoria-ecsel-expo-2026" src="install-night" alt={c.caption} sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
            <figcaption className="mt-3 text-sm text-white/50">{c.caption}</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
