"use client";

import { useLayoutEffect, useRef } from "react";
import { gallery } from "@/data/gallery";
import { CinematicImage } from "@/components/ui/CinematicImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ExcessGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let context: { revert: () => void } | undefined;
    let cancelled = false;

    async function setupScroll() {
      const desktop = window.matchMedia("(min-width: 900px)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!desktop || reducedMotion || !sectionRef.current || !trackRef.current) return;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !sectionRef.current || !trackRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(distance(), window.innerHeight)}`,
            scrub: 0.65,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, sectionRef);
    }

    setupScroll();
    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <section id="excess" ref={sectionRef} className="excess-gallery" aria-labelledby="excess-title">
      <div className="excess-gallery__header shell">
        <SectionLabel chapter="006">LUXURY / EXCESS</SectionLabel>
        <h2 id="excess-title">THE PRICE OF<br /><em>MORE.</em></h2>
        <p>DRAG THE GAZE. SCROLL THE ARCHIVE.</p>
      </div>
      <div ref={trackRef} className="excess-gallery__track">
        {gallery.map((item, index) => (
          <article className={`gallery-frame gallery-frame--${(index % 3) + 1}`} key={item.title} data-cursor="VIEW">
            <div className="gallery-frame__image">
              <CinematicImage
                src={item.image}
                alt={item.alt}
                sizes="(max-width: 899px) 92vw, 58vw"
                objectPosition={item.position}
              />
            </div>
            <div className="gallery-frame__caption">
              <span>{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.subtitle}</p></div>
            </div>
          </article>
        ))}
      </div>
      <div className="excess-gallery__progress" aria-hidden="true"><span /></div>
    </section>
  );
}
