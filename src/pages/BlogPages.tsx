import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { PageShell, PageHero } from '../components/PageShell';
import { Photo } from '../components/Media';
import { POSTS, postBySlug, type Post, type Block } from '../data/blog';
import { serviceByKey } from '../data/services';
import { useLang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;
const ACCENTS = ['#0391D1', '#CB056C', '#FAE926'];

const fmtDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export function PostCard({ p, i, big = false }: { p: Post; i: number; big?: boolean }) {
  const { href } = useLang();
  return (
    <motion.article
      className="group"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }}
    >
      <Link to={href('post', undefined, p.slug)} data-cursor className="block">
        <div className={`relative overflow-hidden rounded-2xl bg-white/5 ${big ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
            <Photo slug={p.cover.slug} src={p.cover.src} alt={p.cover.alt} sizes={big ? '(max-width: 1024px) 100vw, 60vw' : '(max-width: 768px) 100vw, 33vw'} />
          </div>
          <span className="absolute start-4 top-4 h-1.5 w-10 rounded-full" style={{ background: ACCENTS[i % 3] }} />
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] opacity-50">
          {fmtDate(p.date)} · {p.readMin} min
        </p>
        <h3 className={`mt-2 font-display leading-snug ${big ? 'text-2xl md:text-4xl' : 'text-lg md:text-xl'}`}>{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed opacity-60">{p.excerpt}</p>
      </Link>
    </motion.article>
  );
}

export function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <PageShell>
      <PageHero
        kicker="Blog"
        title="CONSEILS DE TERRAIN."
        intro="Impression, marquage, stands, PLV, fichiers : des guides pratiques pour réussir vos supports de communication, tirés de notre quotidien d’agence."
        accent="#CB056C"
      />
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <PostCard p={first} i={0} big />
          <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <PostCard key={p.slug} p={p} i={i + 1} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function BlockView({ b }: { b: Block }) {
  if ('h' in b) return <h2 className="mt-14 font-display text-2xl leading-tight md:text-3xl">{b.h}</h2>;
  if ('p' in b) return <p className="mt-5 text-[1.05rem] leading-[1.85] text-black/75">{b.p}</p>;
  if ('ul' in b)
    return (
      <ul className="mt-5 space-y-3">
        {b.ul.map((li) => (
          <li key={li} className="flex gap-3 text-[1.05rem] leading-[1.75] text-black/75">
            <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-blue" />
            <span>{li}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <aside className="mt-8 rounded-2xl border-s-4 border-ink-yellow bg-black/[0.035] px-6 py-5 text-[1.02rem] leading-relaxed text-black/80">
      <span className="me-2 text-xs font-bold uppercase tracking-[0.2em] text-black/50">Bon à savoir</span>
      {b.tip}
    </aside>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const { href } = useLang();
  const p = postBySlug(slug)!;
  const others = POSTS.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <PageShell>
      <section className="relative bg-ink-black pt-36 text-white md:pt-44">
        <div className="mx-auto max-w-4xl px-6">
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">
            <Link to={href('home')} className="hover:text-white" data-cursor>INKOVA</Link>
            <span aria-hidden>/</span>
            <Link to={href('blog')} className="text-ink-magenta hover:text-white" data-cursor>Blog</Link>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mt-6 font-display leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 4.8vw, 3.8rem)' }}
          >
            {p.title}
          </motion.h1>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/45">
            {fmtDate(p.date)} · {p.readMin} min de lecture · INKOVA Communication
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="relative z-10 -mb-24 aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
          >
            <Photo slug={p.cover.slug} src={p.cover.src} alt={p.cover.alt} eager sizes="(max-width: 1024px) 100vw, 64rem" />
          </motion.div>
        </div>
      </section>

      <article className="relative bg-ink-white pb-20 pt-36 text-ink-black">
        <div className="mx-auto max-w-3xl px-6">
          {p.body.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}

          <div className="mt-16 rounded-3xl bg-ink-black p-8 text-white md:p-10">
            <p className="font-display text-2xl leading-tight md:text-3xl">Un projet en tête ?</p>
            <p className="mt-3 text-white/65">Décrivez votre besoin, nous revenons vers vous avec un devis clair.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`${href('quote')}?service=${p.services[0]}`} data-cursor className="rounded-full bg-ink-blue px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-ink-magenta">
                Demander un devis
              </Link>
              <a href="https://wa.me/213667969758" target="_blank" rel="noreferrer" data-cursor className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white">
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Services liés" className="mt-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/45">Services liés</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {p.services.map((k) => {
                const s = serviceByKey(k);
                return s ? (
                  <li key={k}>
                    <Link to={href('service', undefined, k)} data-cursor className="inline-block rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-black">
                      {s.title.fr}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </nav>
        </div>
      </article>

      <section className="bg-ink-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">À lire aussi</p>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {others.map((o, i) => (
              <PostCard key={o.slug} p={o} i={i} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
