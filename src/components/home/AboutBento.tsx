import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeHref } from '@/lib/navigation';

type AboutBentoProps = {
  locale: Locale;
  dict: Dictionary;
};

type CardLayout = 'featured' | 'stacked' | 'wide';

const cards: ReadonlyArray<{
  key: 'about' | 'skills' | 'experience' | 'services';
  path: string;
  layout: CardLayout;
  className: string;
}> = [
  { key: 'about', path: '/about', layout: 'featured', className: 'lg:col-span-7 lg:row-span-2' },
  { key: 'skills', path: '/skills', layout: 'stacked', className: 'lg:col-span-5' },
  { key: 'experience', path: '/experience', layout: 'stacked', className: 'lg:col-span-5' },
  { key: 'services', path: '/services', layout: 'wide', className: 'lg:col-span-12' },
];

/**
 * Bento grid standing in for the reference template's about block: one large
 * panel plus a stack of smaller ones, each pointing at a real section.
 */
export function AboutBento({ locale, dict }: AboutBentoProps) {
  return (
    <Section className="border-t border-border">
      <Container>
        <Reveal>
          <p className="text-eyebrow uppercase text-muted">{dict.home.bento.label}</p>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          {cards.map((card, index) => {
            const { title, description } = dict.sections[card.key];
            const featured = card.layout === 'featured';
            const wide = card.layout === 'wide';

            return (
              <Reveal key={card.key} delay={index * 0.06} className={card.className} distance={featured ? 24 : 16}>
                <Card
                  href={localeHref(locale, card.path)}
                  className={featured ? 'min-h-[18rem]' : wide ? '' : 'min-h-[10.5rem]'}
                >
                  {featured ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -end-24 -top-28 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
                    />
                  ) : null}

                  <div className={wide ? 'relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between' : 'relative'}>
                    <div>
                      <p className="text-eyebrow tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</p>
                      <h2 className={featured ? 'mt-4 text-h1 font-semibold text-foreground' : 'mt-3 text-h2 font-semibold text-foreground'}>
                        {title}
                      </h2>
                      <p className="mt-3 max-w-md text-small text-muted">{description}</p>

                      {featured ? (
                        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-small text-muted">
                          <li>{dict.about.education.degree}</li>
                          <li>{dict.about.education.year}</li>
                          <li>{dict.contact.location}</li>
                        </ul>
                      ) : null}
                    </div>

                    <div className={wide ? '' : 'mt-8'}>
                      <div className="flex items-center gap-1.5 text-small text-muted transition-colors duration-300 group-hover:text-foreground">
                        <span>{dict.home.bento.open}</span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
