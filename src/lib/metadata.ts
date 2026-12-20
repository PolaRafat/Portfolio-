import type { Metadata } from 'next';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export type LocaleParams = { params: Promise<{ locale: string }> };

export type SectionKey = 'about' | 'skills' | 'experience' | 'services' | 'contact';

export async function pageMetadata({ params }: LocaleParams, section?: SectionKey): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  if (!section) {
    return {
      title: { absolute: dict.meta.title },
      description: dict.meta.description,
    };
  }

  const content = dict.sections[section];

  return {
    title: content.title,
    description: content.description,
  };
}
