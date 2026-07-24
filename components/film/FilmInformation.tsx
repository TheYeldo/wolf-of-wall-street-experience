import { film } from "@/data/film";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const rows = [
  ["TITLE", film.title],
  ["RELEASE YEAR", film.year],
  ["DIRECTOR", film.director],
  ["SCREENPLAY", film.screenwriter],
  ["BASED ON", film.basedOn],
  ["GENRE", film.genre],
  ["RUNTIME", film.runtime],
] as const;

export function FilmInformation() {
  return (
    <section id="legacy" className="film-info light-section" aria-labelledby="film-info-title">
      <div className="shell film-info__layout">
        <Reveal className="film-info__poster">
          <div className="film-info__poster-frame" data-cursor="VIEW">
            <CinematicImage
              src="/images/wolf-of-wall-street/movie-poster.jpg"
              alt="Official poster for The Wolf of Wall Street featuring Leonardo DiCaprio as Jordan Belfort"
              sizes="(max-width: 767px) 80vw, 34vw"
              objectPosition="50% 50%"
            />
          </div>
          <span>ORIGINAL THEATRICAL POSTER / 2013</span>
        </Reveal>
        <div className="film-info__report">
          <SectionLabel chapter="009" tone="dark">FILM LEDGER</SectionLabel>
          <h2 id="film-info-title">THE OFFICIAL<br /><em>REPORT.</em></h2>
          <dl className="film-info__rows">
            {rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="film-info__cast">
            <span>MAIN CAST</span>
            <p>{film.cast}</p>
          </div>
          <p className="film-info__note">
            This experience interprets the film’s themes through original editorial copy and fictional interface data. It does not present financial guidance.
          </p>
        </div>
      </div>
    </section>
  );
}
