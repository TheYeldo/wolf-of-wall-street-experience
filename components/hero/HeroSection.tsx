"use client";

import { ArrowDown, Circle } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { FilmGrainOverlay } from "@/components/ui/FilmGrainOverlay";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MarketTicker } from "@/components/hero/MarketTicker";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

export function HeroSection() {
  const reducedMotion = useReducedMotionPreference();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const imageX = useSpring(rawX, { stiffness: 55, damping: 24 });
  const imageY = useSpring(rawY, { stiffness: 55, damping: 24 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * -18);
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * -12);
  }

  function resetPointer() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section
      id="top"
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-labelledby="hero-title"
    >
      <motion.div className="hero__image" style={reducedMotion ? undefined : { x: imageX, y: imageY }}>
        <CinematicImage
          src="/images/wolf-of-wall-street/jordan-belfort-hero.jpg"
          alt="Leonardo DiCaprio as Jordan Belfort standing before the chaotic Stratton Oakmont office"
          sizes="100vw"
          priority
          objectPosition="52% 38%"
        />
      </motion.div>
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <FilmGrainOverlay />

      <div className="hero__market-open">
        <Circle size={9} fill="currentColor" aria-hidden="true" />
        NYSE 09:30 · MARKET OPEN
      </div>

      <div className="hero__content shell">
        <motion.p
          className="hero__eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
        >
          AN INTERACTIVE CINEMATIC EXPERIENCE
        </motion.p>
        <h1 id="hero-title" className="hero__title">
          {["THE WOLF", "OF WALL", "STREET"].map((line, index) => (
            <span className="hero__title-mask" key={line}>
              <motion.span
                initial={reducedMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.95 + index * 0.1, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="hero__lower"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.75 }}
        >
          <p>
            A market built on desire. An empire powered by persuasion. A closing bell no one can outrun.
          </p>
          <div className="hero__actions">
            <MagneticButton href="#story" cursorLabel="ENTER">ENTER WALL STREET</MagneticButton>
            <MagneticButton href="#rise" variant="outline">EXPLORE THE STORY</MagneticButton>
          </div>
        </motion.div>
      </div>

      <a className="hero__scroll" href="#story" aria-label="Scroll to the story">
        <span>SCROLL TO TRADE</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
      <div className="hero__ticker"><MarketTicker /></div>
    </section>
  );
}
