'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import Image from 'next/image';
import { ButtonLink, buttonStyles } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GridBackdrop } from '@/components/ui/GridBackdrop';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';

/** The CV is a static file in /public, so it is linked, not routed. */
const CV_PATH = '/cv/pola-rafat-amir-cv.pdf';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
};

/**
 * Hero: the statement and the portrait side by side over the grid backdrop,
 * copy on the start side and the portrait on the end side. The two columns
 * stack below the large breakpoint, portrait under the copy, so the name stays
 * in the first screen on a phone.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-9rem)] items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <GridBackdrop />

      <Container className="relative">
        <div className="grid items-center gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <motion.div
            className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-none lg:text-start"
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

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-prose text-body text-muted sm:text-lg lg:mx-0"
            >
              {dict.home.intro}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <ButtonLink href={localeHref(locale, '/contact')}>
                {dict.home.primaryCta}
                <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
              </ButtonLink>
              <ButtonLink variant="secondary" href={localeHref(locale, '/about')}>
                {dict.home.secondaryCta}
              </ButtonLink>
              <a
                href={CV_PATH}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'secondary' })}
              >
                <Download size={16} aria-hidden />
                {dict.cv.label}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? undefined : item}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={prefersReducedMotion ? undefined : 'show'}
            className="order-first w-44 justify-self-center sm:w-56 lg:order-none lg:w-full lg:max-w-[21rem] lg:justify-self-end"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-surface">
              <Image
                src="/portrait.jpg"
                alt={dict.home.portraitAlt}
                fill
                priority
                sizes="(min-width: 1024px) 21rem, (min-width: 640px) 14rem, 11rem"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </Container>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
        <span className="scroll-cue h-10 w-px bg-gradient-to-b from-transparent via-border-strong to-transparent" />
      </div>
    </section>
  );
}
