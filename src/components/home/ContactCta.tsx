import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GridBackdrop } from '@/components/ui/GridBackdrop';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';

type ContactCtaProps = {
  locale: Locale;
  dict: Dictionary;
};

/** Closing call to action, over the same grid backdrop as the hero. */
export function ContactCta({ locale, dict }: ContactCtaProps) {
  return (
    <Section className="relative overflow-hidden border-t border-border">
      <GridBackdrop className="opacity-80" />

      <Container className="relative text-center">
        <Reveal>
          <h2 className="text-h1 font-semibold text-foreground">{dict.home.contact.title}</h2>
          <p className="mx-auto mt-4 max-w-prose text-body text-muted">{dict.home.contact.line}</p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={localeHref(locale, '/contact')}>
              {dict.home.contact.cta}
              <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
