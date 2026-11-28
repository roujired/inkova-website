import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { PageShell, PageHero } from '../components/PageShell';
import { WorkCard } from '../components/WorkCards';
import { PUBLIC_WORK } from '../data/work';
import { useNiches, ACCENT_HEX } from '../data/content';
import { useLang, type Lang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

const COPY: Record<Lang, { kicker: string; title: string; intro: string; all: string }> = {
  fr: {
    kicker: 'Réalisations',
    title: 'DU FICHIER AU MUR. DE L’IDÉE AU STAND.',
    intro: 'Une sélection de projets menés pour nos clients, en Algérie et à l’international. Pour chacun, nous indiquons précisément ce que nous avons fait.',
    all: 'Tout',
  },
  en: {
    kicker: 'Our work',
    title: 'FROM FILE TO WALL. FROM IDEA TO STAND.',
    intro: 'A selection of projects delivered for our clients in Algeria and abroad. For each one, we state exactly what we did.',
    all: 'All',
  },
  ar: {
    kicker: 'أعمالنا',
    title: 'من الملف إلى الجدار. من الفكرة إلى الجناح.',
    intro: 'مختارات من المشاريع التي أنجزناها لعملائنا في الجزائر وخارجها. لكل مشروع نذكر بدقة ما قمنا به.',
    all: 'الكل',
  },
  de: {
    kicker: 'Projekte',
    title: 'VON DER DATEI AN DIE WAND. VON DER IDEE ZUM STAND.',
    intro: 'Eine Auswahl von Projekten für unsere Kunden in Algerien und international. Bei jedem Projekt sagen wir genau, was wir gemacht haben.',
    all: 'Alle',
  },
};

export default function WorkPage() {
  const { lang, href, t } = useLang();
  const niches = useNiches();
  const c = COPY[lang];
  const [filter, setFilter] = useState<NicheKey | 'all'>('all');
  const used = niches.filter((n) => PUBLIC_WORK.some((w) => w.niches.includes(n.key)));
  const list = filter === 'all' ? PUBLIC_WORK : PUBLIC_WORK.filter((w) => w.niches.includes(filter));

  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={c.intro} accent="#CB056C">
        <div className="mt-12 flex flex-wrap gap-2" role="tablist">
          {[{ key: 'all' as const, name: c.all, accent: 'blue' as const }, ...used].map((n) => (
            <button
              key={n.key}
              role="tab"
              aria-selected={filter === n.key}
              onClick={() => setFilter(n.key)}
              data-cursor
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                filter === n.key ? 'border-white bg-white text-black' : 'border-white/20 text-white/70 hover:border-white/60'
              }`}
            >
              {n.key !== 'all' && <span className="h-2 w-2 rounded-full" style={{ background: ACCENT_HEX[n.accent] }} />}
              {n.name}
            </button>
          ))}
        </div>
      </PageHero>
      <section className="bg-ink-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <AnimatePresence mode="popLayout">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {list.map((w, i) => (
                <WorkCard key={w.slug} w={w} i={i} tall={i % 3 === 1} />
              ))}
            </motion.div>
          </AnimatePresence>
          <div className="mt-20">
            <Link to={href('quote')} data-cursor className="inline-block rounded-full bg-ink-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-ink-magenta">
              {t.cta_quote_for}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
