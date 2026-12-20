'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LocaleSwitcher } from '@/components/i18n/LocaleSwitcher';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { cx } from '@/lib/cx';
import { isActivePath, localeHref, navItems } from '@/lib/navigation';

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Floating pill navigation, fixed above the page so the hero grid runs
 * underneath it. Collapses to a wordmark, the language switcher and a menu
 * button below the medium breakpoint.
 */
export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname() ?? localeHref(locale, '');
  const prefersReducedMotion = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const links = navItems.filter((item) => item.key !== 'home');

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 rounded-full border border-border bg-surface/95 pe-2 ps-5 backdrop-blur-sm">
        <Link
          href={localeHref(locale, '')}
          className="rounded-full text-small font-semibold text-foreground transition-colors hover:text-accent"
        >
          {dict.meta.name}
        </Link>

        <nav aria-label={dict.nav.label} className="hidden items-center gap-0.5 md:flex">
          {links.map((item) => {
            const active = isActivePath(pathname, locale, item.path);

            return (
              <Link
                key={item.key}
                href={localeHref(locale, item.path)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'rounded-full px-3 py-1.5 text-small transition-colors duration-200',
                  active ? 'bg-surface-raised text-foreground' : 'text-muted hover:text-foreground',
                )}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <LocaleSwitcher locale={locale} dict={dict} />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? dict.common.close : dict.common.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-border-strong md:hidden"
          >
            {isMenuOpen ? <X size={17} aria-hidden /> : <Menu size={17} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-2 w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-surface shadow-2xl shadow-background/60 md:hidden"
          >
            <nav aria-label={dict.nav.label} className="p-2">
              <ul>
                {navItems.map((item) => {
                  const active = isActivePath(pathname, locale, item.path);

                  return (
                    <li key={item.key}>
                      <Link
                        href={localeHref(locale, item.path)}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        className={cx(
                          'block rounded-sm px-3 py-3 text-body transition-colors',
                          active ? 'bg-surface-raised text-foreground' : 'text-muted hover:text-foreground',
                        )}
                      >
                        {dict.nav[item.key]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
