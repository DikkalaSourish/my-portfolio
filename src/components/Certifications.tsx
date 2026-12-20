import React from 'react';
import { BadgeCheck, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, type CertificationIcon } from '../data/certifications';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const CERT_ICONS: Record<CertificationIcon, React.ElementType> = {
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & Learning"
            subtitle="Verified programs and learning tracks that support my work in AI, cloud, and platform engineering."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((certification, index) => {
            const Icon = CERT_ICONS[certification.icon];

            return (
              <Reveal key={certification.id} delay={0.08 * index} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-panel/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-panel/70 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/[0.06] blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-accent/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified
                    </span>
                  </div>

                  <h3 className="relative mt-5 text-lg leading-snug font-semibold text-ink">
                    {certification.title}
                  </h3>
                  <p className="relative mt-1.5 text-sm font-medium text-accent-soft/90">
                    {certification.issuer}
                    {certification.date ? (
                      <span className="text-muted/60"> · {certification.date}</span>
                    ) : null}
                  </p>
                  <p className="relative mt-3 text-[13px] leading-relaxed text-muted">
                    {certification.description}
                  </p>

                  <div className="relative mt-5 flex items-center gap-2 border-t border-line pt-4">
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                      >
                        Verify credential
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10.5px] text-muted/50">
                        Credential ID and verification available on request
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
