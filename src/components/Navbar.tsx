import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SECTION_IDS } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrolled } from '../hooks/useScrolled';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(16);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          />
        ) : null}
      </AnimatePresence>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || open
            ? 'border-b border-line bg-canvas/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2 font-mono text-[15px] font-semibold tracking-tight text-ink transition-colors hover:text-accent-soft"
          aria-label="Sourish D. — back to top"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:-translate-x-0.5">
            &lt;
          </span>
          <span>{'Sourish'}</span>
          <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
            /&gt;
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-accent-soft' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2.5 -bottom-px h-px rounded-full bg-accent"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download
            className="hidden items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/15 md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel/60 text-ink transition-colors hover:border-accent/40 hover:text-accent-soft lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto max-h-[calc(100dvh-4rem)] max-w-6xl overflow-y-auto px-4 py-3 sm:px-6"
            >
              {NAV_ITEMS.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active === item.id
                      ? 'bg-accent/10 text-accent-soft'
                      : 'text-muted hover:bg-white/5 hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="font-mono text-xs text-muted/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-[#05140f] transition-colors hover:bg-accent-soft"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
    </>
  );
};
