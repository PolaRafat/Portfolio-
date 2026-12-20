import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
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

const cards = [
  { key: 'skills', path: '/skills', className: 'lg:col-span-5' },
  { key: 'experience', path: '/experience', className: 'lg:col-span-5' },
  { key: 'services', path: '/services', className: 'lg:col-span-12' },
] as const;

/**
 * Bento grid standing in for the reference template's about block. The large
 * panel carries the profile text, so its height is earned by content rather than
 * by an image we do not have; the smaller cards point at the remaining sections.
 */
export function AboutBento({ locale, dict }: AboutBentoProps) {
  return (
    <Section id="about" className="border-t border-border">
      <Container>
        <Reveal>
          <p className="text-eyebrow uppercase text-muted">{dict.home.bento.label}</p>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2" distance={24}>
            <Card>
              <div className="relative flex flex-col gap-6 sm:flex-row sm:gap-7">
                <div className="w-full shrink-0 sm:w-48 lg:w-52">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border">
                    <Image
                      src="/portrait.jpg"
                      alt={dict.about.portraitAlt}
                      fill
                      sizes="(min-width: 1024px) 13rem, (min-width: 640px) 12rem, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-eyebrow tabular-nums text-muted">01</p>
                  <h2 className="mt-4 text-h1 font-semibold text-foreground">{dict.sections.about.title}</h2>
                  <div className="mt-5 max-w-[34rem] space-y-3 text-small leading-relaxed text-muted">
                    {dict.about.profile.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative mt-8 border-t border-border pt-5">
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-small text-muted">
                  <li>{dict.about.education.degree}</li>
                  <li>{dict.about.education.year}</li>
                  <li>{dict.contact.location}</li>
                </ul>
                <Link
                  href={localeHref(locale, '/about')}
                  className="group mt-4 inline-flex items-center gap-1.5 text-small font-medium text-foreground transition-colors hover:text-accent"
                >
                  {dict.home.bento.open}
                  <ArrowUpRight
                    size={15}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                  />
                </Link>
              </div>
            </Card>
          </Reveal>

          {cards.map((card, index) => {
            const { title, description } = dict.sections[card.key];
            const wide = card.key === 'services';

            return (
              <Reveal key={card.key} delay={(index + 1) * 0.06} className={card.className} distance={16}>
                <Card href={localeHref(locale, card.path)} className={wide ? '' : 'min-h-[10.5rem]'}>
                  <div className={wide ? 'relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between' : 'relative'}>
                    <div>
                      <p className="text-eyebrow tabular-nums text-muted">{String(index + 2).padStart(2, '0')}</p>
                      <h2 className="mt-3 text-h2 font-semibold text-foreground">{title}</h2>
                      <p className="mt-3 max-w-md text-small text-muted">{description}</p>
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
