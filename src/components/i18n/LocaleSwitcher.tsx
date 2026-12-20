'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeCookieName, localeLabel, localeShortLabel, locales, localizePath, type Locale } from '@/i18n/config';
import { cx } from '@/lib/cx';

type LocaleSwitcherProps = {
  locale: Locale;
  dict: Dictionary;
  className?: string;
};

export function LocaleSwitcher({ locale, dict, className }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;

  const remember = (next: Locale) => {
    document.cookie = `${localeCookieName}=${next}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <div
      role="group"
      aria-label={dict.common.language}
      className={cx('inline-flex items-center gap-0.5 rounded-sm border border-border p-0.5', className)}
    >
      {locales.map((target) => {
        const isCurrent = target === locale;

        return (
          <Link
            key={target}
            href={localizePath(pathname, locale, target)}
            hrefLang={target}
            lang={target}
            title={localeLabel[target]}
            aria-current={isCurrent ? 'true' : undefined}
            onClick={() => remember(target)}
            className={cx(
              'rounded-[4px] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase transition-colors duration-200',
              isCurrent ? 'bg-accent text-accent-foreground' : 'text-muted hover:text-foreground',
            )}
          >
            {localeShortLabel[target]}
          </Link>
        );
      })}
    </div>
  );
}
