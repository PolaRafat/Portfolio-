import { Code2, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { buttonStyles } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import type { Dictionary } from '@/i18n/get-dictionary';

/**
 * Selected work. Each card shows a screenshot of the running site, what the
 * product does, the stack it is built on and links out to the live site and the
 * source. Only projects with a working live link and a public repo appear here.
 */
export function Projects({ dict }: { dict: Dictionary }) {
  const { projects } = dict.home;

  return (
    <Section id="projects" aria-labelledby="projects-title" className="border-t border-border">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-eyebrow uppercase text-muted">{projects.label}</p>
              <h2 id="projects-title" className="mt-3 text-h1 font-semibold text-foreground">
                {projects.title}
              </h2>
            </div>
            <p className="max-w-sm text-small text-muted lg:text-end">{projects.description}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.items.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08} distance={22}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface/70 transition-colors duration-300 hover:border-border-strong">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-raised">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 36rem, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-smooth group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-h2 font-semibold text-foreground">{project.name}</h3>
                  <p className="mt-3 text-small leading-relaxed text-muted">{project.description}</p>

                  <ul className="mb-6 mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border px-2.5 py-1 text-eyebrow text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${projects.live} — ${project.name} (${projects.newTab})`}
                      className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                    >
                      <ExternalLink size={14} aria-hidden />
                      {projects.live}
                    </a>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${projects.code} — ${project.name} (${projects.newTab})`}
                      className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                    >
                      <Code2 size={14} aria-hidden />
                      {projects.code}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
