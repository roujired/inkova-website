import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { WorkCard } from '../components/WorkCards';
import { Loop } from '../components/Media';
import { PUBLIC_WORK } from '../data/work';
import { postsFor } from '../data/blog';
import { PostCard, BLOG_UI } from '../pages/BlogPages';
import { useLang, type Lang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

/** Clients: two rows of real logos moving in opposite directions (decisions doc §11). */
/** Logo aspect ratios (width / height), used to give every logo the same visual weight. */
const RATIO: Record<string, number> = {"crds": 0.971, "daguiani": 1.479, "frater-razes": 2.967, "a-asma-resp": 4.8, "all-plast": 1.621, "amk-onglerie": 3.225, "astoria": 0.867, "bosco": 1.754, "campus-diabete": 2.279, "career-pro-kit": 1.004, "dhl": 7.058, "elysium": 1.029, "golden-tulip": 7.016, "goobiro": 1.617, "jsb": 0.954, "le-audin": 2.583, "le-simou-crepe": 0.933, "msl-designs": 5.696, "salvino-beauty": 1.454, "saonorl": 6.879, "saturne-export": 4.092, "sdb-communication": 5.839, "sheout": 7.389, "sparta": 2.025, "undeniable": 11.863, "winnpro": 4.608, "woodhaus": 1.012, "yupa": 0.887};

const CLIENTS: { name: string; logo?: string }[] = [
  { name: 'YUPA', logo: 'yupa' },
  { name: 'CRDS', logo: 'crds' },
  { name: 'Astoria', logo: 'astoria' },
  { name: 'A.ASMA.RESP', logo: 'a-asma-resp' },
  { name: 'Campus Diabète', logo: 'campus-diabete' },
  { name: 'SARL SDB Communication', logo: 'sdb-communication' },
  { name: 'AMK Onglerie', logo: 'amk-onglerie' },
  { name: 'All Plast', logo: 'all-plast' },
  { name: 'Undeniable', logo: 'undeniable' },
  { name: 'DHL', logo: 'dhl' },
  { name: 'LOGE' },
  { name: 'Elysium', logo: 'elysium' },
  { name: 'SAONORL', logo: 'saonorl' },
  { name: 'Career Pro Kit', logo: 'career-pro-kit' },
  { name: 'SPARTA', logo: 'sparta' },
  { name: 'Winnpro', logo: 'winnpro' },
  { name: 'Bosco', logo: 'bosco' },
  { name: 'Daguiani Promotions', logo: 'daguiani' },
  { name: 'Salvino Beauty', logo: 'salvino-beauty' },
  { name: 'J.S.B', logo: 'jsb' },
  { name: 'Woodhaus', logo: 'woodhaus' },
  { name: 'SARL Saturne Export', logo: 'saturne-export' },
  { name: 'Le Audin', logo: 'le-audin' },
  { name: 'Golden Tulip', logo: 'golden-tulip' },
  { name: 'Ultra Pack — Frater-Razes Group', logo: 'frater-razes' },
  { name: 'GooBiro', logo: 'goobiro' },
  { name: 'Le Simou Crêpe', logo: 'le-simou-crepe' },
  { name: 'SheOut', logo: 'sheout' },
  { name: 'MSL Designs', logo: 'msl-designs' },
];

const TRUST: Record<Lang, string> = {
  fr: 'Ils nous ont fait confiance',
  en: 'They trusted us',
  ar: 'وثقوا بنا',
  de: 'Sie haben uns vertraut',
};

/** Same visual area for every logo: wide wordmarks get shorter, square marks taller. */
function logoHeight(logo: string) {
  const r = RATIO[logo] ?? 2;
  return Math.round(Math.min(58, Math.max(22, Math.sqrt(4400 / r))));
}

function LogoRow({ items, reverse, seconds }: { items: typeof CLIENTS; reverse?: boolean; seconds: number }) {
  const row = [...items, ...items];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex w-max items-center group-hover:[animation-play-state:paused] ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ direction: 'ltr', animationDuration: `${seconds}s` }}
      >
        {row.map((c, i) => (
          <div key={i} className="flex h-20 shrink-0 items-center justify-center px-8 md:h-24 md:px-12" aria-hidden={i >= items.length}>
            {c.logo ? (
              <img
                src={`/clients/${c.logo}.webp`}
                alt={i < items.length ? c.name : ''}
                decoding="async"
                style={{ height: `calc(${logoHeight(c.logo)}px * var(--logo-scale, 1))` }}
                className="w-auto object-contain transition-transform duration-300 hover:scale-110"
              />
            ) : (
              <span className="font-display text-lg tracking-wide text-black/40 md:text-xl">{c.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientStrip() {
  const { lang } = useLang();
  const half = Math.ceil(CLIENTS.length / 2);
  return (
    <section aria-label="Clients" className="[--logo-scale:0.8] md:[--logo-scale:1] overflow-hidden border-y border-black/10 bg-ink-white py-10 text-ink-black md:py-14">
      <p className="mb-6 text-center text-[11px] font-bold uppercase tracking-[0.35em] text-black/60">{TRUST[lang]}</p>
      <LogoRow items={CLIENTS.slice(0, half)} seconds={55} />
      <LogoRow items={CLIENTS.slice(half)} seconds={60} reverse />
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
                <span className="font-display text-xs text-black/55">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-semibold">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Latest articles. */
export function LatestPosts() {
  const { lang, href } = useLang();
  const u = BLOG_UI[lang];
  const [a, ...b] = u.title.replace(/\.$/, '').split(' ');
  return (
    <section className="bg-ink-white text-ink-black">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.6rem)' }}>
            {a} <span className="text-ink-magenta">{b.join(' ')}.</span>
          </h2>
          <Link to={href('blog')} data-cursor className="rounded-full border border-black/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] transition-colors hover:border-black">
            {u.all}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
          {postsFor(lang).slice(0, 3).map((p, i) => (
            <PostCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
