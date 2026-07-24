"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ArrowDownRight } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { FilmGrainOverlay } from "@/components/ui/FilmGrainOverlay";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

const crashPath = "M0 18 L55 30 L105 22 L158 52 L210 46 L262 82 L314 68 L366 116 L420 104 L474 156 L530 148 L590 188";

export function ConsequencesSection({ copy }: { copy: Dictionary["fall"] }) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section id="fall" className="fall-section" aria-labelledby="fall-title">
      <div className="fall-section__broken-grid" aria-hidden="true" />
      <FilmGrainOverlay stronger />
      <div className="fall-section__negative-ticker" aria-hidden="true">
        {copy.ticker}
      </div>
      <div className="shell fall-section__heading">
        <SectionLabel chapter="008" tone="danger">{copy.label}</SectionLabel>
        <h2 id="fall-title">{copy.title}<br />{copy.titleRest} <em>{copy.titleEmphasis}</em></h2>
        <p>{copy.intro}</p>
      </div>

      <div className="shell fall-section__chart">
        <div className="fall-chart__meta">
          <span>{copy.chartMeta}</span>
          <strong><ArrowDownRight size={24} aria-hidden="true" /> -98.74%</strong>
        </div>
        <svg viewBox="0 0 590 205" role="img" aria-label={copy.chartLabel}>
          {[35, 75, 115, 155, 195].map((y) => <line key={y} x1="0" y1={y} x2="590" y2={y} />)}
          <motion.path
            d={crashPath}
            fill="none"
            stroke="#bb4d46"
            strokeWidth="2.5"
            initial={reducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
          />
        </svg>
        <div className="fall-chart__years" aria-hidden="true"><span>1987</span><span>1989</span><span>1991</span><span>1993</span><span>1996</span></div>
      </div>

      <div className="shell fall-section__stories">
        {copy.stories.map((story, index) => (
          <motion.article
            key={story.meta}
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={index ? { delay: 0.1 } : undefined}
          >
            <div className="fall-story__image">
              <CinematicImage
                src={story.image}
                alt={story.alt}
                sizes={story.sizes}
                objectPosition={story.position}
              />
            </div>
            <div className="fall-story__copy"><span>{story.meta}</span><h3>{story.title}</h3><p>{story.body}</p></div>
          </motion.article>
        ))}
      </div>
      <div className="fall-section__warning"><AlertTriangle size={14} aria-hidden="true" /> {copy.warning}</div>
    </section>
  );
}
