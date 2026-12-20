import { notFound } from 'next/navigation';
import { AboutBento } from '@/components/home/AboutBento';
import { ContactCta } from '@/components/home/ContactCta';
import { Hero } from '@/components/home/Hero';
import { Projects } from '@/components/home/Projects';
import { TechStack } from '@/components/home/TechStack';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params });
}

export default async function HomePage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <AboutBento locale={locale} dict={dict} />
      <TechStack dict={dict} />
      <Projects dict={dict} />
      <ContactCta locale={locale} dict={dict} />
    </>
  );
}
