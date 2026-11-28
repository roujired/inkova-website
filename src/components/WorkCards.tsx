import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { MediaItem } from './Media';
import { useLang } from '../lib/i18n';
import type { WorkItem } from '../data/work';

const ease = [0.22, 1, 0.36, 1] as const;

/** Cover of a project: real photo/video, or a typographic poster when no media exists yet. */
export function WorkCover({ w, className = '', eager = false }: { w: WorkItem; className?: string; eager?: boolean }) {
  const { lang } = useLang();
  if (w.cover) {
    const m = w.media.find((x) => x.src === w.cover);
    return (
      <MediaItem
        slug={w.slug}
        src={w.cover}
        kind={w.coverKind ?? m?.kind ?? 'img'}
        alt={m?.alt[lang] ?? w.title[lang]}
        className={className}
        eager={eager}
      />
    );
  }
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-7 text-white ${className}`} style={{ background: w.tone }}>
      <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '18px 18px' }} />
      <span className="relative text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
        {w.place[lang]} · {w.year}
      </span>
      <span className="relative font-display text-3xl leading-[0.95] md:text-4xl" style={{ direction: 'ltr' }}>
        {w.client.split(' · ')[0]}
      </span>
      <div aria-hidden className="relative flex h-1.5 w-24 overflow-hidden rounded-full">
        <span className="flex-1 bg-ink-blue" />
        <span className="flex-1 bg-ink-magenta" />
        <span className="flex-1 bg-ink-yellow" />
      </div>
    </div>
  );
}

/** Photo card linking to a case study. */
export function WorkCard({ w, i = 0, tall = false, showFact = false }: { w: WorkItem; i?: number; tall?: boolean; showFact?: boolean }) {
  const { lang, href, t } = useLang();
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }}
      className="group"
    >
      <Link to={href('case', undefined, w.slug)} data-cursor className="block">
        <div className={`relative overflow-hidden rounded-2xl bg-white/5 ${tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
          <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
            <WorkCover w={w} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-80 transition-opacity group-hover:opacity-100" />
          <span className="absolute bottom-4 start-4 end-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-white">
            <span className="truncate">{w.client.split(' · ')[0]}</span>
            <span className="translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 rtl:-translate-x-2">
              {t.view_case} <span aria-hidden className="inline-block rtl:rotate-180">→</span>
            </span>
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg leading-snug md:text-xl">{w.title[lang]}</h3>
        <p className="mt-2 text-sm leading-relaxed opacity-60">{showFact ? w.fact[lang] : w.scope[lang]}</p>
      </Link>
    </motion.article>
  );
}
