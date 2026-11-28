import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { WorkCard } from '../components/WorkCards';
import { Loop } from '../components/Media';
import { PUBLIC_WORK } from '../data/work';
import { POSTS } from '../data/blog';
import { PostCard } from '../pages/BlogPages';
import { useLang, type Lang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

/** Client names marquee — names only (logos come when the client folder is sorted). */
export function ClientStrip() {
  const names = ['YUPA', 'ASTORIA', 'SDB COMMUNICATION', 'CAMPUS DIABÈTE', 'A.SMA.RESP', 'AMK ONGLERIE', 'CAREER PRO KIT', 'SALVINO BEAUTY', 'BOSCO', 'CRDS', 'DAGUIANI'];
  const row = [...names, ...names];
  return (
    <section aria-label="Clients" className="overflow-hidden border-y border-white/10 bg-ink-black py-7 text-white">
      <div className="marquee flex w-max gap-14 whitespace-nowrap" style={{ direction: 'ltr' }}>
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-14 font-display text-xl text-white/35 md:text-2xl">
            {n}
            <span aria-hidden className={`h-2 w-2 rounded-full ${['bg-ink-blue', 'bg-ink-magenta', 'bg-ink-yellow'][i % 3]}`} />
          </span>
        ))}
      </div>
    </section>
  );
}

const FW: Record<Lang, { kicker: string; sub: string }> = {
  fr: { kicker: 'Réalisations', sub: 'Du photowall expédié en Suisse au stand habillé en une nuit : ce que nous avons vraiment fait, projet par projet.' },
  en: { kicker: 'Our work', sub: 'From a photo wall shipped to Switzerland to a stand dressed overnight: what we actually did, project by project.' },
  ar: { kicker: 'أعمالنا', sub: 'من جدار صور شُحن إلى سويسرا إلى جناح جُهّز في ليلة: ما قمنا به فعلًا، مشروعًا بمشروع.' },
  de: { kicker: 'Projekte', sub: 'Von der Fotowand für die Schweiz bis zum über Nacht gestalteten Stand: was wir wirklich gemacht haben, Projekt für Projekt.' },
};

export function FeaturedWork() {
  const { lang, t, href } = useLang();
  const items = PUBLIC_WORK.filter((w) => w.featured).slice(0, 6);
  return (
    <section id="work" className="bg-ink-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-ink-magenta">
              <span className="h-[2px] w-10 bg-ink-magenta" />
              {FW[lang].kicker}
            </p>
            <h2 className="mt-5 max-w-3xl font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 5vw, 4.2rem)' }}>
              {t.home_proof_title}
            </h2>
            <p className="mt-5 max-w-xl text-white/60">{FW[lang].sub}</p>
          </div>
          <Link to={href('work')} data-cursor className="rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] transition-colors hover:border-white">
            {t.see_work} <span aria-hidden className="inline-block rtl:rotate-180">→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {items.map((w, i) => (
            <WorkCard key={w.slug} w={w} i={i} tall={i % 3 === 1} showFact />
          ))}
        </div>
      </div>
    </section>
  );
}

const SR: Record<Lang, { title: string; text: string; items: string[] }> = {
  fr: {
    title: '17 SECONDES DE TERRAIN.',
    text: 'Pas de banque d’images : uniquement nos chantiers. Presse DTF, massicot, coffrets imprimés, mur LED animé.',
    items: ['Marquage DTF', 'Supports Astoria', 'Kit AMK', 'Mur LED Bosco'],
  },
  en: {
    title: '17 SECONDS ON THE GROUND.',
    text: 'No stock footage: only our own jobs. DTF press, guillotine, printed boxes, animated LED wall.',
    items: ['DTF marking', 'Astoria materials', 'AMK kit', 'Bosco LED wall'],
  },
  ar: {
    title: '17 ثانية من الميدان.',
    text: 'لا صور جاهزة: فقط أعمالنا. مكبس DTF، القص، العلب المطبوعة، شاشة LED متحركة.',
    items: ['طباعة DTF', 'مطبوعات Astoria', 'مجموعة AMK', 'شاشة Bosco'],
  },
  de: {
    title: '17 SEKUNDEN PRAXIS.',
    text: 'Keine Stockbilder: nur unsere eigenen Jobs. DTF-Presse, Schneidemaschine, gedruckte Boxen, animierte LED-Wand.',
    items: ['DTF-Veredelung', 'Astoria-Drucksachen', 'AMK-Kit', 'Bosco-LED-Wand'],
  },
};

export function Showreel() {
  const { lang, t } = useLang();
  const c = SR[lang];
  return (
    <section className="relative overflow-hidden bg-ink-white text-ink-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-24 md:grid-cols-12 md:py-32">
        <motion.div
          className="md:col-span-5 md:col-start-2"
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="relative mx-auto aspect-[9/16] max-w-[340px] overflow-hidden rounded-[2rem] border-[6px] border-black bg-black shadow-[0_40px_80px_-20px_rgba(0,0,0,0.45)]">
            <Loop url="/work/showreel.mp4" poster="/work/showreel.webp" alt={t.showreel} />
            <span className="absolute start-4 top-4 rounded-full bg-ink-magenta px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              {t.showreel}
            </span>
          </div>
        </motion.div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 className="font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}>
            {c.title}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-black/65">{c.text}</p>
          <ol className="mt-10 space-y-3">
            {c.items.map((it, i) => (
              <li key={it} className="flex items-center gap-4 border-b border-black/10 pb-3">
                <span className="font-display text-xs text-black/35">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-semibold">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Latest articles (French only until the blog is translated). */
export function LatestPosts() {
  const { lang, href } = useLang();
  if (lang !== 'fr') return null;
  return (
    <section className="bg-ink-white text-ink-black">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.6rem)' }}>
            CONSEILS <span className="text-ink-magenta">DE TERRAIN.</span>
          </h2>
          <Link to={href('blog')} data-cursor className="rounded-full border border-black/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] transition-colors hover:border-black">
            Tous les articles →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <PostCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
