import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start';

  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
        <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
        {eyebrow}
      </span>
      <h2 className="mt-3.5 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">{subtitle}</p>
      ) : null}
    </div>
  );
};
