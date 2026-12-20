'use client';

import { usePathname } from 'next/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { defaultLocale, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';

export default function NotFound() {
  const pathname = usePathname() ?? '';
  const segment = pathname.split('/')[1] ?? '';
  const locale: Locale = isLocale(segment) ? segment : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <Section>
      <Container>
        <p className="text-eyebrow uppercase text-muted">404</p>
        <h1 className="mt-3 text-h1 font-semibold text-foreground">{dict.notFound.title}</h1>
        <p className="mt-4 max-w-prose text-body text-muted">{dict.notFound.description}</p>
        <div className="mt-8">
          <ButtonLink href={localeHref(locale, '')}>{dict.notFound.cta}</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
