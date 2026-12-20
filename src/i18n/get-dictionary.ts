import type { Locale } from '@/i18n/config';
import ar from '@/i18n/messages/ar.json';
import en from '@/i18n/messages/en.json';

/**
 * The English messages are the source of truth for the dictionary shape.
 * `satisfies` makes TypeScript fail the build when a translation is missing a
 * key or introduces one that does not exist in English.
 */
export type Dictionary = typeof en;

const dictionaries = { en, ar } satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
