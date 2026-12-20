import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';
import { localeHref, sectionItems } from '@/lib/navigation';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params });
}

export default async function HomePage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Section className="flex min-h-[calc(100dvh-4rem)] items-center py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <p className="text-eyebrow uppercase text-muted">{dict.home.eyebrow}</p>
            <h1 className="mt-4 text-display font-semibold text-foreground">{dict.home.title}</h1>
            <p className="mt-6 max-w-prose text-body text-muted">{dict.home.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={localeHref(locale, '/contact')}>
                {dict.home.primaryCta}
                <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
              </ButtonLink>
              <ButtonLink variant="secondary" href={localeHref(locale, '/about')}>
                {dict.home.secondaryCta}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <nav aria-label={dict.home.indexLabel} className="border-t border-border">
              <p className="py-4 text-eyebrow uppercase text-muted">{dict.home.indexTitle}</p>
              <ul>
                {sectionItems.map((item, index) => (
                  <li key={item.key} className="border-t border-border">
                    <Link href={localeHref(locale, item.path)} className="group flex items-center justify-between gap-4 py-4">
                      <span className="flex items-baseline gap-4">
                        <span className="text-eyebrow tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-h3 font-medium text-foreground transition-colors group-hover:text-accent">
                          {dict.nav[item.key]}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden
                        className="shrink-0 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
