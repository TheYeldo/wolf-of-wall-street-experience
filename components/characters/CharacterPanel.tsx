"use client";

import { motion } from "framer-motion";
import type { Character } from "@/types";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface CharacterPanelProps {
  character: Character;
  reversed: boolean;
}

export function CharacterPanel({ character, reversed }: CharacterPanelProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.article
      className={`character-panel${reversed ? " character-panel--reversed" : ""}`}
      initial={reducedMotion ? false : { opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
    >
      <div className="character-panel__image" data-cursor="VIEW">
        <CinematicImage
          src={character.image}
          alt={character.alt}
          sizes="(max-width: 767px) 92vw, 48vw"
          objectPosition={character.position}
        />
        <span className="character-panel__vertical" aria-hidden="true">{character.name}</span>
      </div>
      <div className="character-panel__copy">
        <span className="character-panel__number">CHARACTER / {character.number}</span>
        <h3>{character.name}</h3>
        <p className="character-panel__actor">PORTRAYED BY <strong>{character.actor}</strong></p>
        <p className="character-panel__description">{character.description}</p>
        <div className="character-panel__line" aria-hidden="true"><span /></div>
      </div>
    </motion.article>
  );
}
