import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/personal';

interface PageLoaderProps {
  onDone?: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onDone }) => {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = reduceMotion ? 400 : 1500;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = previousOverflow;
          onDone?.();
        }, 180);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
    };
  }, [reduceMotion, onDone]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="page-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  opacity: 0,
                  scale: 1.03,
                  filter: 'blur(8px)',
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas px-6"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.12] blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-24 w-24 items-center justify-center"
            >
              <motion.span
                aria-hidden="true"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-transparent border-t-accent border-r-emerald-400/50"
              />
              <span
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-line bg-panel/80 backdrop-blur"
              />
              <span className="relative text-gradient font-mono text-xl font-bold tracking-wider">
                SD
              </span>
            </motion.div>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-lg font-bold tracking-tight text-ink sm:text-xl"
            >
              {PROFILE.name}
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 font-mono text-[11px] uppercase tracking-[0.26em] text-muted/70"
            >
              AI Engineer &middot; Portfolio
            </motion.p>

            <div className="mt-7 w-56 sm:w-64">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-accent-soft to-emerald-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted/60">
                <span>LOADING</span>
                <span className="text-accent-soft">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
