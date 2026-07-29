import { CinematicImage } from "@/components/ui/CinematicImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

export function FilmInformation({ copy }: { copy: Dictionary["film"] }) {
  return (
    <section id="legacy" className="film-info light-section" aria-labelledby="film-info-title">
      <div className="shell film-info__layout">
        <Reveal className="film-info__poster">
          <div className="film-info__poster-frame" data-cursor={copy.viewCursor}>
            <CinematicImage
              src="/images/wolf-of-wall-street/movie-poster.jpg"
              alt={copy.posterAlt}
              sizes="(max-width: 767px) 80vw, 34vw"
              objectPosition="50% 50%"
            />
          </div>
          <span>{copy.posterCaption}</span>
        </Reveal>
        <div className="film-info__report">
          <SectionLabel chapter="009" tone="dark">{copy.label}</SectionLabel>
          <h2 id="film-info-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
          <dl className="film-info__rows">
            {copy.rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="film-info__cast">
            <span>{copy.mainCast}</span>
            <p>{copy.cast}</p>
          </div>
          <p className="film-info__note">
            {copy.note}
          </p>
        </div>
      </div>
    </section>
  );
}
