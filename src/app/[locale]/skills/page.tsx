import { notFound } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata, type LocaleParams } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata({ params }, 'skills');
}

export default async function SkillsPage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader
            eyebrow={dict.nav.skills}
            title={dict.sections.skills.title}
            description={dict.sections.skills.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.skills.groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.07}>
              <Card className="min-h-[12rem]">
                <div>
                  <p className="text-eyebrow tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</p>
                  <h2 className="mt-3 text-h2 font-semibold text-foreground">{group.title}</h2>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-border px-3 py-1 text-small text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
