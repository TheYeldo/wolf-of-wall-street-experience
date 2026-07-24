import { characters } from "@/data/characters";
import { CharacterPanel } from "@/components/characters/CharacterPanel";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function CharacterSection() {
  return (
    <section id="characters" className="characters-section light-section" aria-labelledby="characters-title">
      <div className="shell characters-section__heading">
        <SectionLabel chapter="007" tone="dark">THE PLAYERS</SectionLabel>
        <h2 id="characters-title">EVERY EMPIRE<br /><em>HAS A CAST.</em></h2>
        <p>Five forces inside the same volatile market.</p>
      </div>
      <div className="shell characters-section__list">
        {characters.map((character, index) => (
          <CharacterPanel key={character.name} character={character} reversed={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
