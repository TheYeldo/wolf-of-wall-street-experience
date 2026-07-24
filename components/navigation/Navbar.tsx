"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/navigation/MobileMenu";

const navItems = [
  { label: "Story", href: "#story" },
  { label: "The Rise", href: "#rise" },
  { label: "Stratton", href: "#stratton" },
  { label: "Excess", href: "#excess" },
  { label: "Characters", href: "#characters" },
  { label: "The Fall", href: "#fall" },
  { label: "Legacy", href: "#legacy" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("story");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.02, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`} aria-label="Primary navigation">
        <a href="#top" className="navbar__logo" aria-label="The Wolf of Wall Street experience, return to top">
          W<span>$</span>
        </a>
        <div className="navbar__links">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.href}
              className={activeSection === item.href.slice(1) ? "is-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="navbar__status" role="status" aria-label="Decorative market status open">
          <i aria-hidden="true" /> MARKET OPEN
        </div>
        <button
          className="navbar__menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <MobileMenu
        open={menuOpen}
        items={navItems}
        activeSection={activeSection}
        onSelect={() => setMenuOpen(false)}
      />
    </>
  );
}
