"use client";

import { motion } from "framer-motion";
import { Phone, Radio, Zap } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { MarketTicker } from "@/components/hero/MarketTicker";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const callLines = [
  ["LINE 014", "CONNECTED", "+$18,400"],
  ["LINE 092", "PITCHING", "+$06,220"],
  ["LINE 107", "CLOSING", "+$41,810"],
  ["LINE 233", "HOLD", "$00,000"],
] as const;

export function StrattonSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section id="stratton" className="stratton-section" aria-labelledby="stratton-title">
      <div className="stratton-section__backdrop">
        <CinematicImage
          src="/images/wolf-of-wall-street/stratton-oakmont-office.jpg"
          alt="Jordan Belfort energizing the crowded Stratton Oakmont sales floor"
          sizes="100vw"
          objectPosition="50% 30%"
        />
      </div>
      <div className="stratton-section__wash" aria-hidden="true" />
      <div className="stratton-section__lines" aria-hidden="true" />

      <div className="shell stratton-section__content">
        <SectionLabel chapter="003">THE MACHINE</SectionLabel>
        <div className="stratton-section__title-row">
          <h2 id="stratton-title">THE PHONE<br />NEVER <em>SLEEPS.</em></h2>
          <p>A hundred voices. One script. Every connected line feeds the same impossible appetite.</p>
        </div>

        <motion.div
          className="sales-board"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="sales-board__header">
            <span><Radio size={14} aria-hidden="true" /> LIVE SALES NETWORK</span>
            <b><i aria-hidden="true" /> 233 LINES ACTIVE</b>
          </div>
          <div className="sales-board__main">
            <div className="sales-board__metric">
              <span>GROSS COMMISSION / TODAY</span>
              <strong>$2,841,660</strong>
              <em>+18.42% ABOVE OPEN</em>
            </div>
            <div className="sales-board__calls">
              {callLines.map(([line, status, amount], index) => (
                <div key={line}>
                  <span className="call-pulse" style={{ animationDelay: `${index * 0.2}s` }}><Phone size={13} aria-hidden="true" /></span>
                  <b>{line}</b>
                  <span>{status}</span>
                  <em>{amount}</em>
                </div>
              ))}
            </div>
            <div className="sales-board__alerts" role="status" aria-label="Decorative sales notifications">
              <div><Zap size={15} aria-hidden="true" /><span>SALE CLOSED</span><b>+$41,810</b></div>
              <div><Zap size={15} aria-hidden="true" /><span>NEW HIGH</span><b>184.72</b></div>
              <div><Zap size={15} aria-hidden="true" /><span>DESK 04</span><b>LEADING</b></div>
            </div>
          </div>
        </motion.div>
      </div>
      <MarketTicker inverted />
    </section>
  );
}
