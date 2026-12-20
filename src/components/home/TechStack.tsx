import { Container } from '@/components/ui/Container';
import { Marquee } from '@/components/ui/Marquee';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import type { Dictionary } from '@/i18n/get-dictionary';

/** Tech stack band: a short statement plus two counter-scrolling marquees. */
export function TechStack({ dict }: { dict: Dictionary }) {
  const items = dict.home.stack.items;
  const reversed = [...items].reverse();

  return (
    <Section className="border-t border-border">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <Reveal className="min-w-0">
            <p className="text-eyebrow uppercase text-muted">{dict.home.stack.label}</p>
            <h2 className="mt-3 text-h1 font-semibold text-foreground">{dict.home.stack.title}</h2>
            <p className="mt-4 max-w-prose text-body text-muted">{dict.home.stack.description}</p>
            <p className="mt-2 text-small text-muted/70">{dict.home.stack.note}</p>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 overflow-hidden rounded-lg border border-border bg-surface/40">
            <Marquee items={items} className="border-b border-border py-4" />
            <Marquee items={reversed} className="py-4" />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
