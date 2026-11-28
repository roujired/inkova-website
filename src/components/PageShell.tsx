import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from '../sections/Footer';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

/** Big editorial page opener, black, with CMYK hairline + accent kicker. */
export function PageHero({
  kicker,
  title,
  intro,
  accent = '#0391D1',
  children,
}: {
  kicker: string;
  title: string;
  intro?: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-black pb-20 pt-40 text-white md:pb-28 md:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full opacity-[0.16] blur-[140px]"
        style={{ background: accent }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-[3px]">
        <span className="flex-1 bg-ink-blue" />
        <span className="flex-1 bg-ink-magenta" />
        <span className="flex-1 bg-ink-yellow" />
        <span className="flex-1 bg-white" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-white/55"
        >
          <span className="h-[2px] w-10" style={{ background: accent }} />
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease }}
          className="max-w-5xl font-display leading-[0.98]"
          style={{ fontSize: 'clamp(2.4rem, 6.4vw, 5.6rem)' }}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
          >
            {intro}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Light reading section for long-form text pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <section className="bg-ink-white text-ink-black">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28 [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl first:[&_h2]:mt-0 [&_li]:mb-2 [&_p]:mb-5 [&_p]:leading-relaxed [&_p]:text-black/75 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:ps-5 [&_ul]:text-black/75 [&_a]:font-semibold [&_a]:text-ink-blue hover:[&_a]:underline">
        {children}
      </div>
    </section>
  );
}
