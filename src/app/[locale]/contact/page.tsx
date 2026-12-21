import { ArrowUpRight, Download } from 'lucide-react';
import { notFound } from 'next/navigation';
import { buttonStyles } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'contact');
}

export default async function ContactPage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const { contact } = dict;

  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader
            eyebrow={dict.nav.contact}
            title={dict.sections.contact.title}
            description={dict.sections.contact.description}
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface/40">
            {contact.channels.map((channel) => {
              const isExternal = channel.href.startsWith('http');

              return (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 hover:bg-surface"
                  >
                    <span className="text-small text-muted">{channel.label}</span>
                    <span className="flex items-center gap-2 text-small text-foreground">
                      <span dir="ltr">{channel.value}</span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden
                        className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                      />
                    </span>
                  </a>
                </li>
              );
            })}
            <li className="flex items-center justify-between gap-4 px-5 py-4">
              <span className="text-small text-muted">{contact.locationLabel}</span>
              <span className="text-small text-foreground">{contact.location}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <a
            href="/cv/pola-rafat-amir-cv.pdf"
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ variant: 'secondary' })}
          >
            <Download size={16} aria-hidden />
            {dict.cv.label}
          </a>
        </Reveal>
      </Container>
    </Section>
  );
}
