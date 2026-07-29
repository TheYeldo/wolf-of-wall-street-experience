import { CharacterPanel } from "@/components/characters/CharacterPanel";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

export function CharacterSection({ copy }: { copy: Dictionary["characters"] }) {
  return (
    <section id="characters" className="characters-section light-section" aria-labelledby="characters-title">
      <div className="shell characters-section__heading">
        <SectionLabel chapter="007" tone="dark">{copy.label}</SectionLabel>
        <h2 id="characters-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
        <p>{copy.intro}</p>
      </div>
      <div className="shell characters-section__list">
        {copy.items.map((character, index) => (
          <CharacterPanel key={character.name} character={character} reversed={index % 2 === 1} labels={copy} />
        ))}
      </div>
    </section>
  );
}
