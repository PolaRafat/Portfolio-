import { notFound } from 'next/navigation';
import { SectionPlaceholder } from '@/components/sections/SectionPlaceholder';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'services');
}

export default async function ServicesPage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <SectionPlaceholder
      eyebrow={dict.nav.services}
      content={{
        title: dict.sections.services.title,
        description: dict.sections.services.description,
        emptyTitle: dict.services.emptyTitle,
        emptyBody: dict.services.emptyBody,
      }}
    />
  );
}
