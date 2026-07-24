"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

function RollingNumber({ value, suffix, numberLocale }: { value: number; suffix: string; numberLocale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotionPreference();
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(motionValue, "change", (latest) => setDisplay(Math.round(latest)));

  useEffect(() => {
    if (reducedMotion) {
      motionValue.set(value);
      return;
    }
    if (!inView) return;
    const controls = animate(motionValue, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, motionValue, reducedMotion, value]);

  return <span ref={ref}>{display.toLocaleString(numberLocale)}{suffix}</span>;
}

export function StatsSection({ copy }: { copy: Dictionary["stats"] }) {
  return (
    <section className="stats-section light-section" aria-labelledby="stats-title">
      <div className="shell">
        <div className="stats-section__heading">
          <SectionLabel chapter="004" tone="dark">{copy.label}</SectionLabel>
          <h2 id="stats-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
          <p>{copy.disclaimer}</p>
        </div>
        <div className="stats-grid">
          {copy.items.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.045, duration: 0.55 }}
            >
              <span className="stats-grid__index">0{index + 1}</span>
              <strong><RollingNumber value={stat.value} suffix={stat.suffix} numberLocale={copy.numberLocale} /></strong>
              <div className="stats-grid__meta">
                <span>{stat.label}</span>
                <em className={stat.direction === "down" ? "negative" : "positive"}>{stat.change}</em>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
