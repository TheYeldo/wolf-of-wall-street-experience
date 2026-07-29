"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

export function RiseTimeline({ copy }: { copy: Dictionary["rise"] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const nodes = chapterRefs.current.filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const index = Number((visible?.target as HTMLElement | undefined)?.dataset.index);
        if (Number.isFinite(index)) setActiveIndex(index);
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const active = copy.chapters[activeIndex];

  return (
    <section id="rise" className="rise-section" aria-labelledby="rise-title">
      <div className="shell rise-section__heading">
        <SectionLabel chapter="002">{copy.label}</SectionLabel>
        <h2 id="rise-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
        <p>{copy.intro}</p>
      </div>

      <div className="shell rise-timeline">
        <div className="rise-timeline__visual">
          <div className="rise-timeline__image" data-cursor={copy.viewCursor}>
            <AnimatePresence mode="wait">
              <motion.div
                className="rise-timeline__image-frame"
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <CinematicImage
                  src={active.image}
                  alt={active.alt}
                  sizes="(max-width: 900px) 92vw, 54vw"
                  objectPosition={active.position}
                />
              </motion.div>
            </AnimatePresence>
            <div className="rise-timeline__hud">
              <span>STRN / {active.stage}</span>
              <b>{active.market}%</b>
            </div>
          </div>
          <div
            className="rise-timeline__progress"
            role="progressbar"
            aria-label={copy.progressLabel}
            aria-valuemin={1}
            aria-valuemax={copy.chapters.length}
            aria-valuenow={activeIndex + 1}
          >
            <span style={{ transform: `scaleX(${(activeIndex + 1) / copy.chapters.length})` }} />
          </div>
        </div>

        <div className="rise-timeline__chapters">
          {copy.chapters.map((chapter, index) => (
            <article
              key={chapter.id}
              ref={(node) => { chapterRefs.current[index] = node; }}
              data-index={index}
              className={`rise-chapter${activeIndex === index ? " is-active" : ""}`}
            >
              <div className="rise-chapter__mobile-image">
                <CinematicImage
                  src={chapter.image}
                  alt={chapter.alt}
                  sizes="92vw"
                  objectPosition={chapter.position}
                />
              </div>
              <div className="rise-chapter__meta">
                <span>{chapter.number}</span>
                <time>{chapter.stage}</time>
              </div>
              <h3>{chapter.title}</h3>
              <p>{chapter.description}</p>
              <div className="rise-chapter__market"><span>{copy.performance}</span><b>{chapter.market}%</b></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
