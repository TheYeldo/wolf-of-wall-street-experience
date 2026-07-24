"use client";

import { motion } from "framer-motion";
import { marketPoints } from "@/data/market-data";
import { pointsToPath } from "@/lib/utils";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const linePath = pointsToPath(marketPoints);
const areaPath = `${linePath} L550 190 L0 190 Z`;

export function AnimatedChart() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <svg className="animated-chart" viewBox="0 0 550 200" role="img" aria-label="Animated fictional market line rising from left to right">
      <defs>
        <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#79b778" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#79b778" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[35, 75, 115, 155].map((y) => <line key={y} x1="0" y1={y} x2="550" y2={y} className="chart-grid-line" />)}
      {[90, 180, 270, 360, 450].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="190" className="chart-grid-line" />)}
      <motion.path
        d={areaPath}
        fill="url(#chart-area)"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="#a7d6a2"
        strokeWidth="2.2"
        vectorEffect="non-scaling-stroke"
        initial={reducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="550"
        cy="12"
        r="5"
        fill="#d8b465"
        initial={reducedMotion ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.65 }}
      />
    </svg>
  );
}
