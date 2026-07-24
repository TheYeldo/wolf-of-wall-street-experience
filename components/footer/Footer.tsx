import { ArrowUp, GitBranch } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div>
          <a href="#top" className="site-footer__logo" aria-label="Return to top">W<span>$</span></a>
          <p>THE WOLF OF WALL STREET<br /><span>UNOFFICIAL INTERACTIVE EXPERIENCE</span></p>
        </div>
        <div className="site-footer__links">
          <a href="https://github.com/TheYeldo/wolf-of-wall-street-experience" target="_blank" rel="noreferrer"><GitBranch size={15} aria-hidden="true" /> GITHUB</a>
          <a href="#top">BACK TO TOP <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="shell site-footer__meta">
        <p>
          Unofficial fan-made project created for personal, educational, and portfolio purposes. All film imagery, characters, names, and related materials belong to their respective copyright holders. This project is not affiliated with Paramount Pictures, Red Granite Pictures, the filmmakers, or the actors.
        </p>
        <div><span>Created by TheYeldo</span><span>Next.js · TypeScript · Tailwind · Motion · GSAP</span><span>© {new Date().getFullYear()}</span></div>
      </div>
    </footer>
  );
}
