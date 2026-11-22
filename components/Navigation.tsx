"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { NAV_SECTIONS, sectionHref, type SectionId } from "@/lib/sections";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavigationProps {
  activeSection: SectionId | null;
  onHome: () => void;
}

export function Navigation({ activeSection, onHome }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useI18n();

  const handleHome = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsOpen(false);
    onHome();
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-purple-500/20 bg-void/90 backdrop-blur-sm"
    >
      <nav aria-label={t.nav.mainLabel} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <motion.a
            href="/"
            onClick={handleHome}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-glow font-display tracking-[0.2em] text-purple-400 transition-colors hover:text-purple-300"
          >
            <span className="sr-only">{t.nav.homeLabel}</span>
            <span aria-hidden="true">{t.nav.brand}</span>
          </motion.a>

          <div className="flex items-center gap-6 lg:gap-8">
            {/* Desktop navigation */}
            <ul className="hidden gap-6 md:flex lg:gap-8">
              {NAV_SECTIONS.map((id, index) => {
                const isActive = activeSection === id;
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <a
                      href={sectionHref(id)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative whitespace-nowrap font-display text-sm uppercase tracking-[0.15em] transition-colors hover:text-purple-400 lg:text-base",
                        isActive ? "text-purple-400" : "text-gray-300",
                      )}
                    >
                      {t.nav.sections[id]}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -bottom-1 left-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full",
                          isActive ? "w-full" : "w-0",
                        )}
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <LanguageSwitcher />

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="p-2 text-purple-400 md:hidden"
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 overflow-hidden border-t border-purple-500/20 bg-void px-4 pb-4 pt-2 md:hidden"
          >
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={sectionHref(id)}
                  onClick={() => setIsOpen(false)}
                  aria-current={activeSection === id ? "page" : undefined}
                  className="block w-full rounded px-3 py-2 font-display uppercase tracking-[0.15em] text-gray-300 transition-colors hover:bg-purple-500/10 hover:text-purple-400 aria-[current=page]:text-purple-400"
                >
                  {t.nav.sections[id]}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
