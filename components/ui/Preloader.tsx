"use client";

import { AnimatePresence, motion } from "framer-motion";
import { VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

const openingValues = ["184.72", "186.04", "191.88", "188.22", "204.16", "218.40"];

export function Preloader({ copy }: { copy: Dictionary["preloader"] }) {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [valueIndex, setValueIndex] = useState(0);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) {
      const reducedTimer = window.setTimeout(() => {
        setProgress(100);
        setDismissed(true);
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }

    const started = performance.now();
    const duration = 950;
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((performance.now() - started) / duration) * 100));
      setProgress(next);
      setValueIndex((index) => (index + 1) % openingValues.length);
      if (next >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setDismissed(true), 160);
      }
    }, 70);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label={copy.ariaLabel}
        >
          <div className="preloader__top">
            <span>NYSE / 09:30:00</span>
            <span className="preloader__sound"><VolumeX size={14} aria-hidden="true" /> {copy.silent}</span>
          </div>
          <div className="preloader__center">
            <p>{copy.opening}</p>
            <div className="preloader__value"><span>STRN</span> ${openingValues[valueIndex]}</div>
            <div className="preloader__progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
            <strong>{progress.toString().padStart(3, "0")}%</strong>
          </div>
          <div className="preloader__ticker" aria-hidden="true">
            {copy.ticker}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
