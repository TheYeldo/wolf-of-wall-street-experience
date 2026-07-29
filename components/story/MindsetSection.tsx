"use client";

import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { Dictionary } from "@/lib/i18n";

export function MindsetSection({ copy }: { copy: Dictionary["mindset"] }) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section className="mindset-section" aria-label={copy.ariaLabel}>
      <div className="mindset-section__ticker" aria-hidden="true">
        {copy.ticker}
      </div>
      <div className="shell mindset-section__lines">
        {copy.lines.map(([lead, rest], index) => (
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
