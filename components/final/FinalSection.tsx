import { BellRing } from "lucide-react";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { FilmGrainOverlay } from "@/components/ui/FilmGrainOverlay";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { Dictionary } from "@/lib/i18n";

export function FinalSection({ copy }: { copy: Dictionary["final"] }) {
  return (
    <section className="final-section" aria-labelledby="final-title">
      <div className="final-section__image">
        <CinematicImage
          src="/images/wolf-of-wall-street/final-scene.jpg"
          alt={copy.imageAlt}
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
        <div className="final-section__bell"><BellRing size={17} aria-hidden="true" /> {copy.closed}</div>
        <h2 id="final-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
        <p>{copy.body}</p>
        <div className="final-section__actions">
          <MagneticButton href="#top" variant="light">{copy.backToTop}</MagneticButton>
          <MagneticButton
            href="https://github.com/TheYeldo/wolf-of-wall-street-experience"
            variant="outline"
            external
          >
            {copy.github}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
