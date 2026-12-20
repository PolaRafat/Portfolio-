export const locales = ['en', 'ar'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeCookieName = 'NEXT_LOCALE';

export const localeDirection: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  ar: 'rtl',
};

export const localeLabel: Record<Locale, string> = {
  en: 'English',
  ar: 'العربية',
};

export const localeShortLabel: Record<Locale, string> = {
  en: 'EN',
  ar: 'AR',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return localeDirection[locale];
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'ar' : 'en';
}

/**
 * Builds the path of the same page in another locale.
 * `/en/about` -> `/ar/about`
 */
export function localizePath(pathname: string, from: Locale, to: Locale): string {
  const withoutLocale = pathname.replace(new RegExp(`^/${from}(?=/|$)`), '');
  return `/${to}${withoutLocale}`;
}
