"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Navbar({ locale, copy }: { locale: Locale; copy: Dictionary["navigation"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("story");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = copy.items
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
  }, [copy.items]);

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
      <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`} aria-label={copy.ariaLabel}>
        <a href="#top" className="navbar__logo" aria-label={copy.logoLabel}>
          W<span>$</span>
        </a>
        <div className="navbar__links">
          {copy.items.map((item) => (
            <a
              href={item.href}
              key={item.href}
              className={activeSection === item.href.slice(1) ? "is-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="navbar__actions">
          <div className="navbar__status" role="status" aria-label={copy.statusAriaLabel}>
            <i aria-hidden="true" /> {copy.status}
          </div>
          <div className="language-switcher" aria-label={copy.languageLabel}>
            <a href={`/en#${activeSection}`} lang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href={`/ru#${activeSection}`} lang="ru" aria-current={locale === "ru" ? "page" : undefined}>RU</a>
          </div>
          <button
            className="navbar__menu-button"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <MobileMenu
        open={menuOpen}
        items={copy.items}
        activeSection={activeSection}
        eyebrow={copy.mobileEyebrow}
        marketStatus={copy.marketStatus}
        openLabel={copy.open}
        onSelect={() => setMenuOpen(false)}
      />
    </>
  );
}
