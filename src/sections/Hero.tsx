import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Magnetic from '../components/Magnetic';
import InkBackground from '../components/InkBackground';
import { MediaItem } from '../components/Media';
import { useLang } from '../lib/i18n';

/** Real project media for the mosaic (decisions doc Q&A round 2: home hero mosaic). */
const TILES: { slug: string; src: string; kind: 'img' | 'video'; h: string }[][] = [
  [
    { slug: 'yupa-jugendsession-schwyz', src: 'backdrop-group', kind: 'img', h: 'aspect-[3/4]' },
    { slug: 'dtf-gilets-crds-daguiani', src: 'press', kind: 'video', h: 'aspect-[9/14]' },
    { slug: 'les-cahiers-du-praticien-campus-diabete', src: 'magazine', kind: 'img', h: 'aspect-[4/3]' },
    { slug: 'astoria-ecsel-expo-2026', src: 'rollup', kind: 'img', h: 'aspect-[3/4]' },
    { slug: 'field', src: 'sparta-dtf-uv', kind: 'img', h: 'aspect-[3/4]' },
  ],
  [
    { slug: 'astoria-ecsel-expo-2026', src: 'after', kind: 'img', h: 'aspect-[4/5]' },
    { slug: 'amk-onglerie', src: 'flatlay', kind: 'img', h: 'aspect-[4/3]' },
    { slug: 'bosco-led-wall', src: 'logo-reveal', kind: 'video', h: 'aspect-[16/10]' },
    { slug: 'yupa-jugendsession-schwyz', src: 'reserved', kind: 'img', h: 'aspect-[3/4]' },
    { slug: 'career-pro-kit', src: 'posts', kind: 'img', h: 'aspect-[16/10]' },
  ],
  [
    { slug: 'amk-onglerie', src: 'box', kind: 'video', h: 'aspect-[9/14]' },
    { slug: 'salvino-beauty-365', src: 'boxes', kind: 'img', h: 'aspect-[4/5]' },
    { slug: 'dtf-gilets-crds-daguiani', src: 'vest-back', kind: 'img', h: 'aspect-[3/4]' },
    { slug: 'amk-onglerie', src: 'guidelines', kind: 'img', h: 'aspect-[16/10]' },
    { slug: 'field', src: 'ultrapack-goodies', kind: 'img', h: 'aspect-[3/4]' },
  ],
];

function Column({ tiles, dir, speed }: { tiles: (typeof TILES)[0]; dir: 'up' | 'down'; speed: number }) {
  const doubled = [...tiles, ...tiles];
  return (
    <div className="relative h-full overflow-hidden">
      <div className={`mosaic-col flex flex-col gap-3 ${dir === 'down' ? 'mosaic-down' : ''}`} style={{ animationDuration: `${speed}s` }}>
        {doubled.map((tile, i) => (
          <div key={i} className={`${tile.h} w-full shrink-0 overflow-hidden rounded-xl bg-white/5`}>
            <MediaItem slug={tile.slug} src={tile.src} kind={tile.kind} alt="" eager={i < 2} sizes="(max-width: 1024px) 33vw, 18vw" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, href } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const mosaicY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const headline = t.hero_headline as readonly string[];

  return (
    <section ref={ref} id="hero" className="relative min-h-[100svh] overflow-hidden bg-ink-black">
      <div className="absolute inset-0 opacity-50">
        <InkBackground />
      </div>
      <div className="absolute inset-0 noise" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-ink-blue/25 blur-[130px] animate-floaty" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-32 lg:grid-cols-12 lg:pt-24">
        {/* Text */}
        <motion.div className="lg:col-span-6" style={reduce ? {} : { opacity: contentOpacity, y: contentY }}>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.38em] text-white/70"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-ink-yellow" />
            {t.hero_kicker}
            <span className="inline-block h-2 w-2 rounded-full bg-ink-magenta" />
          </motion.p>

          <h1 className="font-display leading-[0.95] text-white" style={{ fontSize: 'clamp(2.6rem, 6.6vw, 6.2rem)' }}>
            {headline.map((word, i) => (
              <span key={i} className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === headline.length - 1 ? <span className="text-ink-blue">{word}</span> : word}
                  {i < headline.length - 1 && <span>&nbsp;</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-7 max-w-lg text-base leading-relaxed text-white/75 md:text-lg"
          >
            {t.hero_sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link
                to={href('work')}
                data-cursor
                className="group relative inline-block overflow-hidden rounded-full bg-ink-blue px-8 py-4 text-sm font-bold uppercase tracking-widest text-white"
              >
                <span className="absolute inset-0 translate-y-full bg-ink-yellow transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-300 group-hover:text-black">{t.see_work}</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to={href('quote')}
                data-cursor
                className="inline-block rounded-full border border-white/30 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-colors duration-300 hover:border-ink-magenta hover:text-ink-magenta"
              >
                {t.nav_devis}
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Mosaic of real projects */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[60vh] lg:col-span-6 lg:h-[86vh]"
        >
          <motion.div className="grid h-full grid-cols-3 gap-3 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]" style={reduce ? {} : { y: mosaicY }}>
            <Column tiles={TILES[0]} dir="up" speed={46} />
            <Column tiles={TILES[1]} dir="down" speed={58} />
            <Column tiles={TILES[2]} dir="up" speed={52} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
