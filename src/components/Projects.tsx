import React from 'react';
import { ArrowUpRight, Cloud, GraduationCap, HelpCircle, Recycle, Sparkles, Sprout, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS, type ProjectThumbIcon, type ProjectTone } from '../data/projects';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';

const THUMB_ICONS: Record<ProjectThumbIcon, React.ElementType> = {
  sprout: Sprout,
  graduation: GraduationCap,
  quiz: HelpCircle,
  cloud: Cloud,
  recycle: Recycle,
};

const TONES: Record<ProjectTone, { bg: string; glow: string; tile: string; glyph: string }> = {
  emerald: {
    bg: 'from-emerald-400/20 via-emerald-500/[0.06] to-transparent',
    glow: 'bg-emerald-400/25',
    tile: 'border-emerald-300/25 bg-emerald-400/10 text-emerald-300',
    glyph: 'text-emerald-300/70',
  },
  teal: {
    bg: 'from-teal-400/20 via-teal-500/[0.06] to-transparent',
    glow: 'bg-teal-400/25',
    tile: 'border-teal-300/25 bg-teal-400/10 text-teal-300',
    glyph: 'text-teal-300/70',
  },
  cyan: {
    bg: 'from-cyan-400/20 via-cyan-500/[0.06] to-transparent',
    glow: 'bg-cyan-400/25',
    tile: 'border-cyan-300/25 bg-cyan-400/10 text-cyan-300',
    glyph: 'text-cyan-300/70',
  },
  blue: {
    bg: 'from-sky-400/20 via-sky-500/[0.06] to-transparent',
    glow: 'bg-sky-400/25',
    tile: 'border-sky-300/25 bg-sky-400/10 text-sky-300',
    glyph: 'text-sky-300/70',
  },
  lime: {
    bg: 'from-lime-400/20 via-lime-500/[0.06] to-transparent',
    glow: 'bg-lime-400/25',
    tile: 'border-lime-300/25 bg-lime-400/10 text-lime-300',
    glyph: 'text-lime-300/70',
  }
};

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            subtitle="Things I've built and ideas I've brought to life."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const Icon = THUMB_ICONS[project.icon];
            const tone = TONES[project.tone];
            const hasLinks = Boolean(project.githubUrl || project.demoUrl);

            return (
              <Reveal key={project.id} delay={0.05 * index} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_28px_70px_-36px_rgba(16,185,129,0.4)]">
                  <div
                    className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-gradient-to-br ${tone.bg}`}
                  >
                    <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-30" />
                    <div
                      aria-hidden="true"
                      className={`absolute -top-12 -right-10 h-40 w-40 rounded-full blur-3xl ${tone.glow}`}
                    />
                    <div className="relative flex h-full items-center justify-between gap-4 px-5">
                      <span
                        className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur transition-transform duration-300 group-hover:scale-105 ${tone.tile}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="text-right">
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
                          {project.category}
                        </p>
                        <p className={`mt-1.5 font-mono text-xl font-semibold ${tone.glyph}`}>
                          {String(index + 1).padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3.5 left-5 font-mono text-[9px] tracking-[0.2em] text-white/20"
                    >
                      {'<system.build />'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-accent-soft">
                        {project.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                      {project.description}
                    </p>

                    {project.highlight ? (
                      <p className="mt-3 flex items-start gap-1.5 text-[11px] font-medium text-emerald-300/80">
                        <Zap className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{project.highlight}</span>
                      </p>
                    ) : null}

                    {project.note ? (
                      <p className="mt-3 text-[11px] leading-relaxed text-muted/60 italic">
                        {project.note}
                      </p>
                    ) : null}

                    {project.tech.length > 0 ? (
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="flex items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-muted"
                          >
                            <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-auto pt-5" />
                    )}

                    {hasLinks ? (
                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                          >
                            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub
                          </a>
                        ) : null}
                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex items-center gap-2 rounded-xl border border-line bg-panel/30 px-4 py-3 text-[11px] text-muted/60">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent/70" aria-hidden="true" />
            <p>Repositories and live demos will be linked here once they are ready to share.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
