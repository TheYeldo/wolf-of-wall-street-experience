import { ArrowUp, GitBranch } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export function Footer({ copy }: { copy: Dictionary["footer"] }) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div>
          <a href="#top" className="site-footer__logo" aria-label={copy.logoLabel}>W<span>$</span></a>
          <p>{copy.title}<br /><span>{copy.subtitle}</span></p>
        </div>
        <div className="site-footer__links">
          <a href="https://github.com/TheYeldo/wolf-of-wall-street-experience" target="_blank" rel="noreferrer"><GitBranch size={15} aria-hidden="true" /> GITHUB</a>
          <a href="#top">{copy.backToTop} <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="shell site-footer__meta">
        <p>
          {copy.disclaimer}
        </p>
        <div><span>{copy.createdBy}</span><span>Next.js · TypeScript · Tailwind · Motion · GSAP</span><span>© {new Date().getFullYear()}</span></div>
      </div>
    </footer>
  );
}
