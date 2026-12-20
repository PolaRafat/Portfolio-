import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';

export type SectionContent = {
  title: string;
  description: string;
  emptyTitle: string;
  emptyBody: string;
};

type SectionPlaceholderProps = {
  eyebrow: string;
  content: SectionContent;
};

/**
 * Shared shell for the sections that exist structurally but have no content
 * yet. Each section page renders this until real content is written. The top
 * padding clears the floating navigation.
 */
export function SectionPlaceholder({ eyebrow, content }: SectionPlaceholderProps) {
  return (
    <Section className="pb-20 pt-32 sm:pt-36">
      <Container>
        <Reveal>
          <PageHeader eyebrow={eyebrow} title={content.title} description={content.description} />
          <EmptyState title={content.emptyTitle} description={content.emptyBody} />
        </Reveal>
      </Container>
    </Section>
  );
}
