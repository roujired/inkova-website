import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { PageShell, PageHero } from '../components/PageShell';
import { Photo } from '../components/Media';
import { postsFor, postBySlug, type Post, type Block } from '../data/blog';
import { serviceByKey } from '../data/services';
import { useLang, type Lang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;
const ACCENTS = ['#009FE3', '#E5007D', '#FFED00'];


const UI: Record<Lang, { kicker: string; title: string; intro: string; read: string; tip: string; ctaT: string; ctaP: string; quote: string; related: string; more: string; all: string; locale: string }> = {
  fr: { kicker: 'Blog', title: 'CONSEILS DE TERRAIN.', intro: 'Impression, marquage, stands, PLV, fichiers : des guides pratiques pour réussir vos supports de communication, tirés de notre quotidien d’agence.', read: 'min de lecture', tip: 'Bon à savoir', ctaT: 'Un projet en tête ?', ctaP: 'Décrivez votre besoin, nous revenons vers vous avec un devis clair.', quote: 'Demander un devis', related: 'Services liés', more: 'À lire aussi', all: 'Tous les articles →', locale: 'fr-FR' },
  en: { kicker: 'Blog', title: 'FIELD-TESTED ADVICE.', intro: 'Printing, branding, booths, displays, files: practical guides to get your communication materials right, drawn from our day-to-day agency work.', read: 'min read', tip: 'Good to know', ctaT: 'Have a project in mind?', ctaP: 'Describe what you need and we will come back with a clear quote.', quote: 'Request a quote', related: 'Related services', more: 'Read next', all: 'All articles →', locale: 'en-GB' },
  ar: { kicker: 'المدونة', title: 'نصائح من الميدان.', intro: 'الطباعة، التخصيص، الأجنحة، وسائل العرض، الملفات: أدلة عملية لإنجاح وسائل اتصالكم، مستوحاة من عملنا اليومي في الوكالة.', read: 'دقائق قراءة', tip: 'معلومة مفيدة', ctaT: 'لديكم مشروع؟', ctaP: 'صفوا لنا حاجتكم، وسنعود إليكم بعرض سعر واضح.', quote: 'اطلب عرض سعر', related: 'خدمات ذات صلة', more: 'اقرأ أيضًا', all: 'كل المقالات ←', locale: 'ar-DZ' },
  de: { kicker: 'Blog', title: 'TIPPS AUS DER PRAXIS.', intro: 'Druck, Veredelung, Messestände, Displays, Druckdaten: praktische Leitfäden für gelungene Kommunikationsmittel, aus unserem Agenturalltag.', read: 'Min. Lesezeit', tip: 'Gut zu wissen', ctaT: 'Ein Projekt im Kopf?', ctaP: 'Beschreiben Sie Ihren Bedarf, wir melden uns mit einem klaren Angebot.', quote: 'Angebot anfordern', related: 'Passende Leistungen', more: 'Weiterlesen', all: 'Alle Artikel →', locale: 'de-DE' },
};
export const BLOG_UI = UI;

const fmtDate = (iso: string, lang: Lang) => new Date(iso + 'T12:00:00Z').toLocaleDateString(UI[lang].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function PostCard({ p, i, big = false }: { p: Post; i: number; big?: boolean }) {
  const { href, lang } = useLang();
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
          {fmtDate(p.date, lang)} · {p.readMin} min
        </p>
        <h3 className={`mt-2 font-display leading-snug ${big ? 'text-2xl md:text-4xl' : 'text-lg md:text-xl'}`}>{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed opacity-60">{p.excerpt}</p>
      </Link>
    </motion.article>
  );
}

export function BlogPage() {
  const { lang } = useLang();
  const u = UI[lang];
  const [first, ...rest] = postsFor(lang);
  return (
    <PageShell>
      <PageHero
        kicker={u.kicker}
        title={u.title}
        intro={u.intro}
        accent="#E5007D"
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

function BlockView({ b, lang }: { b: Block; lang: Lang }) {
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
      <span className="me-2 text-xs font-bold uppercase tracking-[0.2em] text-black/50">{UI[lang].tip}</span>
      {b.tip}
    </aside>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const { href, lang } = useLang();
  const u = UI[lang];
  const p = postBySlug(slug, lang)!;
  const others = postsFor(lang).filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <PageShell>
      <section className="relative bg-ink-black pt-36 text-white md:pt-44">
        <div className="mx-auto max-w-4xl px-6">
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">
            <Link to={href('home')} className="hover:text-white" data-cursor>INKOVA</Link>
            <span aria-hidden>/</span>
            <Link to={href('blog')} className="text-ink-magenta hover:text-white" data-cursor>{u.kicker}</Link>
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
            {fmtDate(p.date, lang)} · {p.readMin} {u.read} · INKOVA Communication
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
            <BlockView key={i} b={b} lang={lang} />
          ))}

          <div className="mt-16 rounded-3xl bg-ink-black p-8 text-white md:p-10">
            <p className="font-display text-2xl leading-tight md:text-3xl">{u.ctaT}</p>
            <p className="mt-3 text-white/65">{u.ctaP}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`${href('quote')}?service=${p.services[0]}`} data-cursor className="rounded-full bg-ink-blue px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-ink-magenta">
                {u.quote}
              </Link>
              <a href="https://wa.me/213667969758" target="_blank" rel="noreferrer" data-cursor className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white">
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label={u.related} className="mt-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/45">{u.related}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {p.services.map((k) => {
                const s = serviceByKey(k);
                return s ? (
                  <li key={k}>
                    <Link to={href('service', undefined, k)} data-cursor className="inline-block rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-black">
                      {s.title[lang]}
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
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">{u.more}</p>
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
