"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ArrowDownRight } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { FilmGrainOverlay } from "@/components/ui/FilmGrainOverlay";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const crashPath = "M0 18 L55 30 L105 22 L158 52 L210 46 L262 82 L314 68 L366 116 L420 104 L474 156 L530 148 L590 188";

export function ConsequencesSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section id="fall" className="fall-section" aria-labelledby="fall-title">
      <div className="fall-section__broken-grid" aria-hidden="true" />
      <FilmGrainOverlay stronger />
      <div className="fall-section__negative-ticker" aria-hidden="true">
        STRN -18.42% &nbsp; OAK -31.09% &nbsp; BLFR HALTED &nbsp; YCHT SEIZED &nbsp; MARKET PRESSURE: CRITICAL
      </div>
      <div className="shell fall-section__heading">
        <SectionLabel chapter="008" tone="danger">THE CORRECTION</SectionLabel>
        <h2 id="fall-title">EVERY EMPIRE HAS<br />A <em>CLOSING BELL.</em></h2>
        <p>
          When ambition can no longer price its own consequences, the market corrects everything at once.
        </p>
      </div>

      <div className="shell fall-section__chart">
        <div className="fall-chart__meta">
          <span>STRATTON COMPOSITE / SIX-YEAR VIEW</span>
          <strong><ArrowDownRight size={24} aria-hidden="true" /> -98.74%</strong>
        </div>
        <svg viewBox="0 0 590 205" role="img" aria-label="Animated fictional market line falling sharply from left to right">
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
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="fall-story__image">
            <CinematicImage
              src="/images/wolf-of-wall-street/fbi-investigation.jpg"
              alt="FBI agent Patrick Denham applying pressure during the investigation"
              sizes="(max-width: 767px) 92vw, 53vw"
              objectPosition="62% 35%"
            />
          </div>
          <div className="fall-story__copy"><span>01 / PRESSURE</span><h3>THE NUMBERS START TALKING.</h3><p>The noise fades. Paper trails remain.</p></div>
        </motion.article>
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.1 }}
        >
          <div className="fall-story__image">
            <CinematicImage
              src="/images/wolf-of-wall-street/jordan-collapse.jpg"
              alt="Jordan Belfort being taken into custody in The Wolf of Wall Street"
              sizes="(max-width: 767px) 92vw, 42vw"
              objectPosition="44% 38%"
            />
          </div>
          <div className="fall-story__copy"><span>02 / CONSEQUENCE</span><h3>THE EXIT IS NOT A SALE.</h3><p>At the end of the line, persuasion meets a fact it cannot move.</p></div>
        </motion.article>
      </div>
      <div className="fall-section__warning"><AlertTriangle size={14} aria-hidden="true" /> FICTIONAL MARKET VISUALIZATION · NOT FINANCIAL ADVICE</div>
    </section>
  );
}
