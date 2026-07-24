"use client";

import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const lines = [
  ["AMBITION", "DOES NOT KNOW WHEN TO STOP."],
  ["EVERY SALE", "BUILDS THE EMPIRE."],
  ["THE HIGHER", "THE NUMBER, THE HARDER THE FALL."],
  ["POWER", "MOVES FAST. CONSEQUENCES MOVE FASTER."],
] as const;

export function MindsetSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section className="mindset-section" aria-label="Ambition and consequence intermission">
      <div className="mindset-section__ticker" aria-hidden="true">
        AMBITION / PERSUASION / APPETITE / GREED / VELOCITY / CONSEQUENCE / AMBITION / PERSUASION / APPETITE
      </div>
      <div className="shell mindset-section__lines">
        {lines.map(([lead, rest], index) => (
          <motion.p
            key={lead}
            initial={reducedMotion ? false : { x: index % 2 ? 34 : -34 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.72 }}
          >
            <strong>{lead}</strong> {rest}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
