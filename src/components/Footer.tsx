import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIALS } from '../data/personal';
import { SocialIcon } from './SocialIcon';

export const Footer: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-line/60 bg-panel/20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent-soft"
              aria-label="Sourish D. — back to top"
            >
              <span aria-hidden="true" className="text-accent">
                &lt;
              </span>
              Sourish
              <span aria-hidden="true" className="text-accent">
                /&gt;
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Building intelligent solutions, one line of code at a time.
            </p>
            <p className="mt-4 font-mono text-[11px] text-muted/50">{PROFILE.location}</p>
          </div>

          <nav aria-label="Footer" className="md:justify-self-center">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/60">
              Navigate
            </h2>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-8 gap-y-2">
              {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[13px] text-muted transition-colors hover:text-accent-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/60">
              Connect
            </h2>
            <div className="mt-3.5 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  {...(social.id === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white/[0.02] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent-soft"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-accent-soft"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </motion.button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[11px] text-muted/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Sourish D. All Rights Reserved.</p>
          <p className="font-mono">Designed &amp; built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
