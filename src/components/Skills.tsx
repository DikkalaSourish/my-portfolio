import React from 'react';
import { BrainCircuit, CloudCog, CodeXml, Cpu, LayoutTemplate, Server } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryIcon } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';

const CATEGORY_ICONS: Record<SkillCategoryIcon, React.ElementType> = {
  code: CodeXml,
  frontend: LayoutTemplate,
  ai: BrainCircuit,
  backend: Server,
  cloud: CloudCog,
  tools: Cpu,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="My Technical Arsenal"
            subtitle="The languages, frameworks, and platforms I use to design, build, and ship applications."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <Reveal key={category.id} delay={0.05 * index} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-panel/70 hover:shadow-[0_24px_60px_-32px_rgba(16,185,129,0.35)] sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft transition-colors group-hover:border-accent/40">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <h3 className="text-[15px] font-semibold text-ink">{category.title}</h3>
                    </div>
                    <span className="font-mono text-[10px] text-muted/40">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="flex items-center gap-1.5 rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 text-[11.5px] font-medium text-ink/85 transition-colors hover:border-accent/30 hover:bg-accent/[0.06] hover:text-ink"
                      >
                        <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
