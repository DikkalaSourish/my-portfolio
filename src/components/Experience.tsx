import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, BookOpen, Briefcase, Sparkles, Users } from 'lucide-react';
import { EXPERIENCE, type ExperienceType } from '../data/experience';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const TYPE_META: Record<ExperienceType, { icon: React.ElementType; label: string }> = {
  internship: { icon: Briefcase, label: 'Internship' },
  community: { icon: Users, label: 'Community Internship' },
  mentorship: { icon: Sparkles, label: 'Mentorship' },
  leadership: { icon: Award, label: 'Leadership' },
  membership: { icon: BookOpen, label: 'Community' },
};

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title="Experience & Leadership"
            subtitle="Internships, community initiatives, and student leadership that shaped how I build and collaborate."
          />
        </Reveal>

        <div ref={timelineRef} className="relative mt-12 pl-7 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-[11px] w-px bg-line sm:left-[15px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-1 bottom-1 left-[11px] w-px origin-top bg-gradient-to-b from-emerald-300 via-accent to-emerald-600/40 sm:left-[15px]"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((entry, index) => {
              const meta = TYPE_META[entry.type];
              const Icon = meta.icon;
              return (
                <Reveal key={entry.id} delay={0.04 * index} y={20}>
                  <article className="group relative rounded-2xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:border-accent/25 hover:bg-panel/70 sm:p-6">
                    <span className="absolute top-6 -left-[35px] flex h-7 w-7 items-center justify-center rounded-full border border-accent/30 bg-canvas text-accent-soft shadow-[0_0_0_4px_rgba(16,23,25,1)] sm:-left-[43px]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-ink sm:text-[17px]">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-sm text-accent-soft/90">{entry.organization}</p>
                      </div>
                      <span className="inline-flex items-center rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-wide text-muted">
                        {entry.period ?? meta.label}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">{entry.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-emerald-400/10 bg-accent/[0.06] px-2 py-0.5 font-mono text-[10.5px] text-emerald-300/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
