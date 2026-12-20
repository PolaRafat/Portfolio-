import { defaultLocale, isLocale, type Locale } from '@/i18n/config';

/**
 * Picks the best supported locale from an `Accept-Language` header.
 * Falls back to the default locale when nothing matches.
 */
export function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, quality] = part.trim().split(';q=');
      return { tag: (tag ?? '').trim().toLowerCase(), quality: quality ? Number.parseFloat(quality) : 1 };
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const entry of ranked) {
    const base = entry.tag.split('-')[0] ?? '';
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}
