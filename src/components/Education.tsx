import React from 'react';
import { Calendar, GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Academics"
            title="Education"
            subtitle="The academic foundation behind my work in artificial intelligence and software engineering."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {EDUCATION.map((entry, index) => {
            const Icon = entry.id === 'btech' ? GraduationCap : School;
            const isCurrent = entry.status === 'current';

            return (
              <Reveal key={entry.id} delay={0.08 * index} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-panel/70 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-wide ${
                        isCurrent
                          ? 'border-emerald-400/25 bg-accent/10 text-emerald-300'
                          : 'border-line bg-white/[0.03] text-muted'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent ? 'animate-pulse bg-emerald-400' : 'bg-muted/50'
                        }`}
                      />
                      {isCurrent ? 'In Progress' : 'Completed'}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg leading-snug font-semibold text-ink">
                    {entry.qualification}
                  </h3>
                  {entry.specialization ? (
                    <p className="mt-1.5 text-sm font-medium text-accent-soft/90">
                      {entry.specialization}
                    </p>
                  ) : null}
                  <p className="mt-3 text-sm text-muted">{entry.institution}</p>

                  <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 font-mono text-[11px] text-muted/80">
                    <Calendar className="h-3.5 w-3.5 text-accent/70" aria-hidden="true" />
                    {entry.period}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[11px] text-muted/50">
            Academic records and scores are available on request.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
