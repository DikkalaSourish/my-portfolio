import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data/personal';
import { SocialIcon } from './SocialIcon';
import { TechIcon } from './TechIcon';

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const RoleRotator: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="relative inline-flex items-baseline whitespace-nowrap">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={PROFILE.roles[index]}
          initial={reduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -14, filter: 'blur(6px)' }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient font-bold"
        >
          {PROFILE.roles[index]}
        </motion.span>
      </AnimatePresence>
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-[1.05em] w-[2px] animate-pulse rounded-full bg-accent-soft align-baseline"
      />
      <span className="sr-only">{PROFILE.roles.join(', ')}</span>
    </span>
  );
};

interface FloatingChipProps {
  label: string;
  className: string;
  delay?: number;
}

const FloatingChip: React.FC<FloatingChipProps> = ({ label, className, delay = 0 }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`absolute z-20 hidden items-center gap-1.5 rounded-full border border-line bg-panel/90 px-2.5 py-1.5 text-[11px] font-medium text-ink shadow-lg shadow-black/40 backdrop-blur-md sm:flex ${className}`}
    >
      <TechIcon name={label} className="h-3 w-3" />
      <span>{label}</span>
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-emerald-500/[0.06] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-emerald-300">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-[2.15rem] leading-[1.15] font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            <span className="block">
              Hi, I&apos;m <span className="text-ink">Sourish.</span>
            </span>
            <span className="mt-3 block text-xl font-bold tracking-tight sm:text-2xl lg:text-[2rem]">
              <RoleRotator />
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-[#05140f] shadow-[0_16px_40px_-16px_rgba(16,185,129,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft"
            >
              Explore My Projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel/70 px-5 py-3 text-sm font-semibold text-ink backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-panel"
            >
              <Download className="h-4 w-4 text-accent-soft" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 px-1 py-3 text-sm font-semibold text-accent transition-colors hover:text-accent-soft"
            >
              Contact Me
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-9 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted/60">
              Connect
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <div className="flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  {...(social.id === 'email'
                    ? {}
                    : { target: '_blank', rel: 'noreferrer' })}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-panel/50 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent-soft"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-accent/10 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="absolute -top-6 right-4 font-mono text-5xl font-bold text-white/[0.04] select-none"
          >
            &lt;/&gt;
          </span>

          <div className="glow-ring relative rounded-[2rem] border border-line bg-panel/70 p-2.5 backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/5">
              <img
                src={PROFILE.photo}
                alt="Portrait of Sourish D."
                width={800}
                height={1000}
                className="aspect-[4/5] w-full object-cover object-top"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1113] via-[#0b1113]/75 to-transparent p-4 pt-16">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent-soft">
                      AI Engineer
                    </p>
                    <p className="text-sm font-semibold text-ink">{PROFILE.name}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Open to work
                  </span>
                </div>
              </div>
            </div>
          </div>

          <FloatingChip label="Python" className="-left-3 top-12" delay={0.2} />
          <FloatingChip label="GenAI" className="-right-3 top-24" delay={1.1} />
          <FloatingChip label="React" className="-left-4 bottom-32" delay={0.6} />
          <FloatingChip label="AWS" className="-right-4 bottom-20" delay={1.6} />
        </motion.div>
      </div>

      <div className="relative mt-14 flex justify-center lg:mt-6">
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-muted/50 transition-colors hover:text-accent"
        >
          <span>Scroll</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1 transition-colors group-hover:border-accent/40">
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 9, 0], opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-accent"
            />
          </span>
        </a>
      </div>
    </section>
  );
};
