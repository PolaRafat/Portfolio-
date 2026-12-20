'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LocaleSwitcher } from '@/components/i18n/LocaleSwitcher';
import { Container } from '@/components/ui/Container';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { cx } from '@/lib/cx';
import { isActivePath, localeHref, navItems } from '@/lib/navigation';

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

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

  const desktopLinks = navItems.filter((item) => item.key !== 'home');

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={localeHref(locale, '')}
          className="rounded-sm text-small font-semibold text-foreground transition-colors hover:text-accent"
        >
          {dict.meta.name}
        </Link>

        <nav aria-label={dict.nav.label} className="hidden items-center gap-1 md:flex">
          {desktopLinks.map((item) => {
            const active = isActivePath(pathname, locale, item.path);

            return (
              <Link
                key={item.key}
                href={localeHref(locale, item.path)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'rounded-sm px-3 py-2 text-small transition-colors duration-200',
                  active ? 'text-foreground' : 'text-muted hover:text-foreground',
                )}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} dict={dict} />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? dict.common.close : dict.common.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-border-strong md:hidden"
          >
            {isMenuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {isMenuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t border-border bg-background md:hidden"
          >
            <Container className="py-3">
              <nav aria-label={dict.nav.label}>
                <ul className="flex flex-col">
                  {navItems.map((item) => {
                    const active = isActivePath(pathname, locale, item.path);

                    return (
                      <li key={item.key} className="border-b border-border/70 last:border-b-0">
                        <Link
                          href={localeHref(locale, item.path)}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setIsMenuOpen(false)}
                          className={cx(
                            'block py-3 text-body transition-colors',
                            active ? 'text-foreground' : 'text-muted hover:text-foreground',
                          )}
                        >
                          {dict.nav[item.key]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex items-center justify-between pt-4">
                <span className="text-eyebrow uppercase text-muted">{dict.common.language}</span>
                <LocaleSwitcher locale={locale} dict={dict} />
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
