import { ArrowUpRight, Languages, Monitor, Server, Store } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'services');
}

/** One icon per service, in the order the dictionary lists them. */
const icons: readonly LucideIcon[] = [Monitor, Languages, Server, Store];

export default async function ServicesPage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const { intro, items, cta } = dict.services;

  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader eyebrow={dict.nav.services} title={dict.sections.services.title} description={intro} />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => {
            const Icon = icons[index] ?? Monitor;

            return (
              <Reveal key={item.title} delay={index * 0.07}>
                <div className="flex h-full flex-col rounded-lg border border-border bg-surface/70 p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface-raised text-accent">
                    <Icon size={18} aria-hidden />
                  </span>
                  <h2 className="mt-5 text-h2 font-semibold text-foreground">{item.title}</h2>
                  <p className="mt-3 text-small leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-5 rounded-lg border border-border bg-surface/70 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-h2 font-semibold text-foreground">{cta.title}</p>
              <p className="mt-2 text-small text-muted">{cta.body}</p>
            </div>
            <ButtonLink href={localeHref(locale, '/contact')} className="shrink-0">
              {cta.button}
              <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
