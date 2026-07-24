import { CinematicImage } from "@/components/ui/CinematicImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function EditorialIntro() {
  return (
    <section id="story" className="editorial-intro light-section" aria-labelledby="intro-title">
      <div className="financial-grid" aria-hidden="true" />
      <div className="shell editorial-intro__layout">
        <div className="editorial-intro__image-wrap">
          <span className="editorial-intro__vertical">CHAPTER I · THE PROPOSITION</span>
          <Reveal className="editorial-intro__image">
            <CinematicImage
              src="/images/wolf-of-wall-street/jordan-and-naomi.jpg"
              alt="Leonardo DiCaprio and Margot Robbie as Jordan Belfort and Naomi Lapaglia"
              sizes="(max-width: 767px) 92vw, 52vw"
              objectPosition="50% 38%"
            />
          </Reveal>
          <span className="editorial-intro__caption">ARCHIVE FRAME / PARAMOUNT · 2013</span>
        </div>
        <div className="editorial-intro__copy">
          <SectionLabel chapter="001" tone="dark">THE FILM</SectionLabel>
          <Reveal>
            <p className="editorial-intro__chapter" aria-hidden="true">01</p>
            <h2 id="intro-title">FORTUNE FAVORS<br /><em>THE FEARLESS.</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="editorial-intro__lead">
              New York, 1987. The phone is a weapon, confidence is inventory, and every “no” is simply an unfinished sale.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="editorial-intro__body">
              Martin Scorsese’s feverish portrait of Jordan Belfort turns a financial rise into a study of appetite—how ambition becomes identity, how luxury becomes expectation, and how the loudest room can still miss the warning bell.
            </p>
          </Reveal>
          <dl className="editorial-intro__facts">
            <div><dt>RELEASE</dt><dd>2013</dd></div>
            <div><dt>DIRECTOR</dt><dd>Martin Scorsese</dd></div>
            <div><dt>RUNTIME</dt><dd>180 min</dd></div>
            <div><dt>GENRE</dt><dd>Biography · Crime</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
