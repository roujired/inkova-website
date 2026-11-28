import { Link } from 'react-router';
import { PageShell, PageHero } from '../components/PageShell';
import { PUBLIC_WORK } from '../data/work';
import { useNiches, ACCENT_HEX } from '../data/content';
import { useLang, type Lang } from '../lib/i18n';

const COPY: Record<Lang, { kicker: string; title: string; intro: string }> = {
  fr: {
    kicker: 'Réalisations',
    title: 'DU FICHIER AU MUR. DE L’IDÉE AU STAND.',
    intro: 'Une sélection de projets menés pour nos clients, en Algérie et à l’international. Pour chacun, nous indiquons précisément ce que nous avons fait.',
  },
  en: {
    kicker: 'Our work',
    title: 'FROM FILE TO WALL. FROM IDEA TO STAND.',
    intro: 'A selection of projects delivered for our clients in Algeria and abroad. For each one, we state exactly what we did.',
  },
  ar: {
    kicker: 'أعمالنا',
    title: 'من الملف إلى الجدار. من الفكرة إلى الجناح.',
    intro: 'مختارات من المشاريع التي أنجزناها لعملائنا في الجزائر وخارجها. لكل مشروع نذكر بدقة ما قمنا به.',
  },
  de: {
    kicker: 'Projekte',
    title: 'VON DER DATEI AN DIE WAND. VON DER IDEE ZUM STAND.',
    intro: 'Eine Auswahl von Projekten für unsere Kunden in Algerien und international. Bei jedem Projekt sagen wir genau, was wir gemacht haben.',
  },
};

export default function WorkPage() {
  const { lang, href, t } = useLang();
  const niches = useNiches();
  const c = COPY[lang];

  return (
    <PageShell>
      <PageHero kicker={c.kicker} title={c.title} intro={c.intro} accent="#CB056C" />
      <section className="bg-ink-white text-ink-black">
        <ol className="mx-auto max-w-7xl divide-y divide-black/10 px-6 py-10 md:py-16">
          {PUBLIC_WORK.map((w, i) => (
            <li key={w.slug} className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8">
              <span className="font-display text-sm text-black/30 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <div className="md:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-black/45">
                  {w.client} · {w.place[lang]} · {w.year}
                </p>
                <h2 className="mt-3 font-display text-2xl leading-snug md:text-3xl">{w.title[lang]}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/65 md:text-base">{w.scope[lang]}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 md:col-span-4 md:justify-end">
                {w.niches.map((k) => {
                  const n = niches.find((x) => x.key === k)!;
                  return (
                    <li key={k}>
                      <Link
                        to={href(k)}
                        data-cursor
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-black"
                      >
                        <span className="h-2 w-2 rounded-full" style={{ background: ACCENT_HEX[n.accent] }} />
                        {n.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <Link
            to={href('quote')}
            data-cursor
            className="inline-block rounded-full bg-ink-black px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-ink-blue"
          >
            {t.cta_quote_for}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
