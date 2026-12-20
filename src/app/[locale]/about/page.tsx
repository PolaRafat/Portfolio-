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
  return pageMetadata({ params }, 'about');
}

export default async function AboutPage({ params }: LocaleParams) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const { about } = dict;

  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader
            eyebrow={dict.nav.about}
            title={dict.sections.about.title}
            description={dict.sections.about.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div className="max-w-prose space-y-4 text-body leading-relaxed">
              {about.profile.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'text-foreground' : 'text-muted'}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={0.06}>
              <Card>
                <div>
                  <p className="text-eyebrow uppercase text-muted">{about.educationLabel}</p>
                  <h2 className="mt-3 text-h3 font-medium text-foreground">{about.education.degree}</h2>
                  <p className="mt-2 text-small text-muted">{about.education.school}</p>
                  <p className="mt-3 text-small text-muted">{about.education.year}</p>
                  <p className="text-small text-muted">{about.education.gpa}</p>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.12}>
              <Card>
                <div>
                  <p className="text-eyebrow uppercase text-muted">{about.certificationsLabel}</p>
                  <ul className="mt-3 space-y-2">
                    {about.certifications.map((item) => (
                      <li key={item} className="text-small text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.18}>
              <Card>
                <div>
                  <p className="text-eyebrow uppercase text-muted">{about.languagesLabel}</p>
                  <ul className="mt-3 space-y-2">
                    {about.languages.map((item) => (
                      <li key={item} className="text-small text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
