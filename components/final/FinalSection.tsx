import { BellRing } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { FilmGrainOverlay } from "@/components/ui/FilmGrainOverlay";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FinalSection() {
  return (
    <section className="final-section" aria-labelledby="final-title">
      <div className="final-section__image">
        <CinematicImage
          src="/images/wolf-of-wall-street/final-scene.jpg"
          alt="Leonardo DiCaprio as Jordan Belfort facing the consequences of his rise"
          sizes="100vw"
          objectPosition="50% 28%"
        />
      </div>
      <div className="final-section__overlay" aria-hidden="true" />
      <FilmGrainOverlay />
      <div className="final-section__numbers" aria-hidden="true">
        <span>184.72</span><span>000.00</span><span>-98.74%</span>
      </div>
      <div className="shell final-section__content">
        <div className="final-section__bell"><BellRing size={17} aria-hidden="true" /> MARKET CLOSED · 16:00 EST</div>
        <h2 id="final-title">THE MARKET CLOSES.<br /><em>THE STORY REMAINS.</em></h2>
        <p>Numbers fade. Consequences keep their value.</p>
        <div className="final-section__actions">
          <MagneticButton href="#top" variant="light">RETURN TO THE TOP</MagneticButton>
          <MagneticButton
            href="https://github.com/TheYeldo/wolf-of-wall-street-experience"
            variant="outline"
            external
          >
            VIEW THE PROJECT ON GITHUB
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
