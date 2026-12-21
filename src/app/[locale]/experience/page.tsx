import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'experience');
}

/**
 * Experience as a numbered timeline. Every entry is something that exists:
 * project work, the DEPI programme from the CV and the graduation project.
 * No employer, title or date is claimed that we cannot point at.
 */
export default async function ExperiencePage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const { intro, entries } = dict.experience;

  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader eyebrow={dict.nav.experience} title={dict.sections.experience.title} description={intro} />
        </Reveal>

        <ol className="mt-12 space-y-4">
          {entries.map((entry, index) => (
            <Reveal key={entry.title} delay={index * 0.07}>
              <li className="grid gap-4 rounded-lg border border-border bg-surface/70 p-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <div>
                  <p className="text-eyebrow tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</p>
                  <p className="mt-2 text-small text-muted">{entry.meta}</p>
                </div>

                <div className="min-w-0">
                  <h2 className="text-h2 font-semibold text-foreground">{entry.title}</h2>
                  <p className="mt-3 max-w-prose text-small leading-relaxed text-muted">{entry.description}</p>

                  {entry.tags.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-border px-2.5 py-1 text-eyebrow text-muted">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
