"use client";

import { motion } from "framer-motion";
import { Phone, Radio, Zap } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { MarketTicker } from "@/components/hero/MarketTicker";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

export function StrattonSection({ copy, ticker }: { copy: Dictionary["stratton"]; ticker: Dictionary["marketTicker"] }) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section id="stratton" className="stratton-section" aria-labelledby="stratton-title">
      <div className="stratton-section__backdrop">
        <CinematicImage
          src="/images/wolf-of-wall-street/stratton-oakmont-office.jpg"
          alt={copy.imageAlt}
          sizes="100vw"
          objectPosition="50% 30%"
        />
      </div>
      <div className="stratton-section__wash" aria-hidden="true" />
      <div className="stratton-section__lines" aria-hidden="true" />

      <div className="shell stratton-section__content">
        <SectionLabel chapter="003">{copy.label}</SectionLabel>
        <div className="stratton-section__title-row">
          <h2 id="stratton-title">{copy.title}<br />{copy.titleRest} <em>{copy.titleEmphasis}</em></h2>
          <p>{copy.intro}</p>
        </div>

        <motion.div
          className="sales-board"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="sales-board__header">
            <span><Radio size={14} aria-hidden="true" /> {copy.network}</span>
            <b><i aria-hidden="true" /> {copy.activeLines}</b>
          </div>
          <div className="sales-board__main">
            <div className="sales-board__metric">
              <span>{copy.commission}</span>
              <strong>$2,841,660</strong>
              <em>{copy.aboveOpen}</em>
            </div>
            <div className="sales-board__calls">
              {copy.callLines.map(([line, status, amount], index) => (
                <div key={line}>
                  <span className="call-pulse" style={{ animationDelay: `${index * 0.2}s` }}><Phone size={13} aria-hidden="true" /></span>
                  <b>{line}</b>
                  <span>{status}</span>
                  <em>{amount}</em>
                </div>
              ))}
            </div>
            <div className="sales-board__alerts" role="status" aria-label={copy.notificationsLabel}>
              {copy.alerts.map(([label, value]) => (
                <div key={label}><Zap size={15} aria-hidden="true" /><span>{label}</span><b>{value}</b></div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <MarketTicker copy={ticker} inverted />
    </section>
  );
}
