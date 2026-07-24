"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { statistics } from "@/data/statistics";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

function RollingNumber({ value, suffix }: { value: number; suffix: string }) {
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

  return <span ref={ref}>{display.toLocaleString("en-US")}{suffix}</span>;
}

export function StatsSection() {
  return (
    <section className="stats-section light-section" aria-labelledby="stats-title">
      <div className="shell">
        <div className="stats-section__heading">
          <SectionLabel chapter="004" tone="dark">THE NUMBERS</SectionLabel>
          <h2 id="stats-title">WHEN THE ROOM<br /><em>MEASURES ITSELF.</em></h2>
          <p>CINEMATIC PRESENTATION DATA · FICTIONAL VALUES FOR VISUAL STORYTELLING</p>
        </div>
        <div className="stats-grid">
          {statistics.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.045, duration: 0.55 }}
            >
              <span className="stats-grid__index">0{index + 1}</span>
              <strong><RollingNumber value={stat.value} suffix={stat.suffix} /></strong>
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
