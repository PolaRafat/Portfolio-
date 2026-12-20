import { notFound } from 'next/navigation';
import { SectionPlaceholder } from '@/components/sections/SectionPlaceholder';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'experience');
}

export default async function ExperiencePage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <SectionPlaceholder
      eyebrow={dict.nav.experience}
      content={{
        title: dict.sections.experience.title,
        description: dict.sections.experience.description,
        emptyTitle: dict.experience.emptyTitle,
        emptyBody: dict.experience.emptyBody,
      }}
    />
  );
}
