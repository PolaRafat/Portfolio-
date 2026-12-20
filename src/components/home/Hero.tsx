'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GridBackdrop } from '@/components/ui/GridBackdrop';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
};

/** Hero: one centred statement over the grid backdrop, staggered on load. */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-9rem)] items-center overflow-hidden pb-20 pt-32">
      <GridBackdrop />

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={prefersReducedMotion ? undefined : container}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'show'}
        >
          <motion.p variants={item} className="text-eyebrow uppercase text-muted">
            {dict.home.eyebrow}
          </motion.p>

          <motion.h1 variants={item} className="mt-5 text-display font-semibold text-foreground">
            {dict.home.titleLead} <span className="text-accent">{dict.home.titleAccent}</span>
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-6 max-w-prose text-body text-muted sm:text-lg">
            {dict.home.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={localeHref(locale, '/contact')}>
              {dict.home.primaryCta}
              <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
            </ButtonLink>
            <ButtonLink variant="secondary" href={localeHref(locale, '/about')}>
              {dict.home.secondaryCta}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
        <span className="scroll-cue h-10 w-px bg-gradient-to-b from-transparent via-border-strong to-transparent" />
      </div>
    </section>
  );
}
