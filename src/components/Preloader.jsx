import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LOGO_SRC } from "../data/wisataData.js";
import { useSiteData } from "../context/SiteDataContext.jsx";

export const PRELOADER_DURATION = 1400;
export const PRELOADER_REDUCED_DURATION = 250;

export default function Preloader({ onDone }) {
  const { content, settings } = useSiteData();
  const { brand } = content;
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = prefersReduced
      ? PRELOADER_REDUCED_DURATION
      : PRELOADER_DURATION;
    const startedAt = performance.now();
    let frame;

    const tick = (now) => {
      const elapsed = now - startedAt;
      const next = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(next);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        onDone?.();
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone, prefersReduced]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      key="preloader"
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman Bukit Domba Kuring"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-charcoal px-6 text-paper"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: prefersReduced ? 0.1 : 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-turmeric/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-leaf/15 blur-3xl" />

      <motion.div
        className="relative flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.6, ease: "easeOut" }}
      >
        <motion.img
          src={LOGO_SRC}
          alt=""
          aria-hidden="true"
          width="96"
          height="96"
          className="h-28 w-28 rounded-full bg-paper-light p-2 object-contain shadow-ticket"
          animate={prefersReduced ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
        />
        <p className="mt-6 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
          {settings.siteName}
        </p>
        <p className="mt-2 font-body text-sm italic text-paper/70">
          {brand.greeting}
        </p>

        <div
          className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-paper/15 sm:w-64"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-leaf via-turmeric to-turmeric-light"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="mt-3 font-heading text-xs font-semibold tracking-[0.3em] text-turmeric-light">
          {progress.toString().padStart(3, "0")}%
        </span>
      </motion.div>
    </motion.div>
  );
}
