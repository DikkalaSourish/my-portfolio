import React from 'react';
import { BrainCircuit, Cloud, LayoutTemplate, Lightbulb, Terminal } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, PROFILE } from '../data/personal';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const HIGHLIGHT_ICONS = {
  ai: BrainCircuit,
  code: LayoutTemplate,
  cloud: Cloud,
  problem: Lightbulb,
};

const CodeLine: React.FC<{ number: number; children: React.ReactNode }> = ({
  number,
  children,
}) => (
  <div className="flex gap-4">
    <span aria-hidden="true" className="w-4 shrink-0 text-right text-muted/25 select-none">
      {number}
    </span>
    <span className="whitespace-pre">{children}</span>
  </div>
);

export const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="About Me"
            subtitle="A little about the developer behind the code."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-accent/[0.05] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/60 backdrop-blur">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <div aria-hidden="true" className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="font-mono text-[11px] text-muted/60">profile.ts</span>
                  <span aria-hidden="true" className="w-10" />
                </div>

                <div className="overflow-x-auto p-5 font-mono text-[12px] leading-6 sm:text-[12.5px]">
                  <CodeLine number={1}>
                    <span className="text-emerald-300/90">const</span>{' '}
                    <span className="text-ink">sourish</span>{' '}
                    <span className="text-muted/60">=</span> <span className="text-muted/60">{'{'}</span>
                  </CodeLine>
                  <CodeLine number={2}>
                    {'  '}
                    <span className="text-sky-300/80">education</span>
                    <span className="text-muted/60">:</span>{' '}
                    <span className="text-emerald-200/80">&apos;B.Tech CSE (AI &amp; ML)&apos;</span>
                    <span className="text-muted/60">,</span>
                  </CodeLine>
                  <CodeLine number={3}>
                    {'  '}
                    <span className="text-sky-300/80">college</span>
                    <span className="text-muted/60">:</span>{' '}
                    <span className="text-emerald-200/80">&apos;AITAM&apos;</span>
                    <span className="text-muted/60">,</span>
                  </CodeLine>
                  <CodeLine number={4}>
                    {'  '}
                    <span className="text-sky-300/80">batch</span>
                    <span className="text-muted/60">:</span>{' '}
                    <span className="text-emerald-200/80">&apos;2023 – 2027&apos;</span>
                    <span className="text-muted/60">,</span>
                  </CodeLine>
                  <CodeLine number={5}>
                    {'  '}
                    <span className="text-sky-300/80">focus</span>
                    <span className="text-muted/60">: [</span>
                    <span className="text-emerald-200/80">&apos;GenAI&apos;</span>
                    <span className="text-muted/60">, </span>
                    <span className="text-emerald-200/80">&apos;LLMs&apos;</span>
                    <span className="text-muted/60">, </span>
                    <span className="text-emerald-200/80">&apos;RAG&apos;</span>
                    <span className="text-muted/60">],</span>
                  </CodeLine>
                  <CodeLine number={6}>
                    {'  '}
                    <span className="text-sky-300/80">location</span>
                    <span className="text-muted/60">:</span>{' '}
                    <span className="text-emerald-200/80">&apos;Srikakulam, IN&apos;</span>
                    <span className="text-muted/60">,</span>
                  </CodeLine>
                  <CodeLine number={7}>
                    {'  '}
                    <span className="text-sky-300/80">learning</span>
                    <span className="text-muted/60">:</span>{' '}
                    <span className="text-amber-200/90">true</span>
                    <span className="text-muted/60">,</span>
                  </CodeLine>
                  <CodeLine number={8}>
                    <span className="text-muted/60">{'}'};</span>
                  </CodeLine>
                </div>

                <div className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-[11px] text-emerald-300/80">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>building every day</span>
                  <span aria-hidden="true" className="ml-auto animate-pulse text-muted/40">
                    ▍
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/60">
                <span className="rounded-md border border-line bg-white/[0.03] px-2 py-1">
                  {PROFILE.educationSummary}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-4">
                <p className="text-base leading-relaxed font-medium text-ink sm:text-lg">
                  {ABOUT_PARAGRAPHS[0]}
                </p>
                {ABOUT_PARAGRAPHS.slice(1).map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted sm:text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((highlight, index) => {
                const Icon = HIGHLIGHT_ICONS[highlight.icon];
                return (
                  <Reveal key={highlight.title} delay={0.06 * index}>
                    <div className="group h-full rounded-2xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-panel/70">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft transition-colors group-hover:border-accent/40">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3.5 text-sm font-semibold text-ink">{highlight.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {highlight.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
