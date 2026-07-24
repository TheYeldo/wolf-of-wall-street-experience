"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  items: readonly NavItem[];
  activeSection: string;
  eyebrow: string;
  marketStatus: string;
  openLabel: string;
  onSelect: () => void;
}

export function MobileMenu({ open, items, activeSection, eyebrow, marketStatus, openLabel, onSelect }: MobileMenuProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          className="mobile-menu"
          initial={reducedMotion ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="mobile-menu__eyebrow">{eyebrow}</p>
          <ul>
            {items.map((item, index) => (
              <motion.li
                key={item.href}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.04 }}
              >
                <a
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? "is-active" : ""}
                  onClick={onSelect}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <div className="mobile-menu__footer">
            <span>{marketStatus}</span>
            <b><i aria-hidden="true" /> {openLabel}</b>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
