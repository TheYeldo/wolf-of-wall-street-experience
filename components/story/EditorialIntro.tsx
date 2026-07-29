import { CinematicImage } from "@/components/ui/CinematicImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

export function EditorialIntro({ copy }: { copy: Dictionary["editorial"] }) {
  return (
    <section id="story" className="editorial-intro light-section" aria-labelledby="intro-title">
      <div className="financial-grid" aria-hidden="true" />
      <div className="shell editorial-intro__layout">
        <div className="editorial-intro__image-wrap">
          <span className="editorial-intro__vertical">{copy.vertical}</span>
          <Reveal className="editorial-intro__image">
            <CinematicImage
              src="/images/wolf-of-wall-street/jordan-and-naomi.jpg"
              alt={copy.imageAlt}
              sizes="(max-width: 767px) 92vw, 52vw"
              objectPosition="50% 38%"
            />
          </Reveal>
          <span className="editorial-intro__caption">{copy.caption}</span>
        </div>
        <div className="editorial-intro__copy">
          <SectionLabel chapter="001" tone="dark">{copy.label}</SectionLabel>
          <Reveal>
            <p className="editorial-intro__chapter" aria-hidden="true">01</p>
            <h2 id="intro-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="editorial-intro__lead">
              {copy.lead}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="editorial-intro__body">
              {copy.body}
            </p>
          </Reveal>
          <dl className="editorial-intro__facts">
            {copy.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
