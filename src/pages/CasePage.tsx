import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { PageShell } from '../components/PageShell';
import { MediaItem } from '../components/Media';
import { WorkCover } from '../components/WorkCards';
import { PUBLIC_WORK, workBySlug } from '../data/work';
import { serviceByKey } from '../data/services';
import { useNiches, ACCENT_HEX } from '../data/content';
import { useLang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

export default function CasePage({ slug }: { slug: string }) {
  const { lang, t, href } = useLang();
  const niches = useNiches();
  const w = workBySlug(slug)!;
  const idx = PUBLIC_WORK.findIndex((x) => x.slug === slug);
  const next = PUBLIC_WORK[(idx + 1) % PUBLIC_WORK.length];
  const mainNiche = niches.find((n) => n.key === w.niches[0])!;
  const accent = ACCENT_HEX[mainNiche.accent];
  const gallery = w.media.filter((m) => m.src !== w.cover || w.media.length === 1);

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative bg-ink-black pt-28 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Link to={href('work')} className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/50 hover:text-white" data-cursor>
              <span aria-hidden className="inline-block rtl:rotate-180">←</span> {t.nav_work}
            </Link>
            <p className="mt-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
              <span className="h-[2px] w-10" style={{ background: accent }} />
              {w.client}
            </p>
            <h1 className="mt-5 max-w-5xl font-display leading-[1.0]" style={{ fontSize: 'clamp(2rem, 5.2vw, 4.6rem)' }}>
              {w.title[lang]}
            </h1>
          </motion.div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 py-8 md:grid-cols-4">
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t.client}</dt>
              <dd className="mt-2 text-sm font-semibold">{w.client}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t.place}</dt>
              <dd className="mt-2 text-sm font-semibold">{w.place[lang]}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t.year}</dt>
              <dd className="mt-2 text-sm font-semibold">{w.year}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t.nav_services}</dt>
              <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold">
                {w.services.map((k) => {
                  const s = serviceByKey(k)!;
                  return (
                    <Link key={k} to={href('service', undefined, k)} className="underline decoration-white/30 underline-offset-4 hover:decoration-white" data-cursor>
                      {s.title[lang]}
                    </Link>
                  );
                })}
              </dd>
            </div>
          </dl>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="mx-auto max-w-7xl px-6 pb-16"
        >
          <div className="aspect-[16/9] overflow-hidden rounded-3xl md:aspect-[21/9]">
            <WorkCover w={w} eager />
          </div>
        </motion.div>
      </section>

      {/* Story */}
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/45">{t.the_project}</h2>
            <p className="mt-4 text-lg leading-relaxed text-black/75 md:text-xl">{w.body[0][lang]}</p>
            <h2 className="mt-12 text-[11px] font-bold uppercase tracking-[0.3em] text-black/45">{t.what_we_did}</h2>
            <p className="mt-4 text-lg leading-relaxed text-black/75 md:text-xl">{w.body[1][lang]}</p>
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/45">{t.deliverables}</h2>
            <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
              {w.deliverables.map((d, i) => (
                <li key={i} className="flex items-baseline gap-4 py-3.5">
                  <span className="font-display text-xs" style={{ color: mainNiche.accent === 'yellow' ? '#1D1D1B' : accent }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-semibold">{d[lang]}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {w.niches.map((k) => {
                const n = niches.find((x) => x.key === k)!;
                return (
                  <Link key={k} to={href(k)} className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3 py-1.5 text-xs font-semibold hover:border-black" data-cursor>
                    <span className="h-2 w-2 rounded-full" style={{ background: ACCENT_HEX[n.accent] }} />
                    {n.name}
                  </Link>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="bg-ink-black text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-20 md:grid-cols-2 md:gap-6 md:py-28">
            {gallery.map((m, i) => (
              <motion.figure
                key={m.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease }}
                className={m.wide ? 'md:col-span-2' : ''}
              >
                <div className={`overflow-hidden rounded-2xl bg-white/5 ${m.wide ? 'aspect-[16/9]' : m.kind === 'video' ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                  <MediaItem slug={w.slug} src={m.src} kind={m.kind} alt={m.alt[lang]} sizes={m.wide ? '100vw' : '(max-width: 768px) 100vw, 50vw'} />
                </div>
                <figcaption className="mt-3 text-xs text-white/50">{m.alt[lang]}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      {/* Next */}
      <section className="border-t border-white/10 bg-ink-black text-white">
        <Link to={href('case', undefined, next.slug)} className="group mx-auto flex max-w-7xl flex-col gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between" data-cursor>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">{t.next_project}</p>
            <p className="mt-3 max-w-3xl font-display text-2xl leading-snug transition-colors group-hover:text-ink-yellow md:text-4xl">{next.title[lang]}</p>
          </div>
          <div className="h-28 w-44 shrink-0 overflow-hidden rounded-xl md:h-32 md:w-52">
            <WorkCover w={next} />
          </div>
        </Link>
        <div className="mx-auto max-w-7xl px-6 pb-20">
          <Link to={href('quote')} className="inline-block rounded-full bg-ink-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-ink-magenta" data-cursor>
            {t.cta_quote_for}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
