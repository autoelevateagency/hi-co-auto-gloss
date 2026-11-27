"use client";

import { useEffect, type ReactElement } from "react";

import { BookCallButton } from "@/components/BookCallButton/BookCallButton";
import { Logo } from "@/components/Logo/Logo";
import { useLocale } from "@/context/LocaleContext";
import { useUi } from "@/context/UiContext";
import { NAV_ITEMS, type NavItemId } from "@/data/site";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { useHeaderScroll } from "@/lib/hooks/useHeaderScroll";

const NAV_LABELS: Record<NavItemId, "home" | "services" | "work" | "why" | "contact"> = {
  hero: "home",
  services: "services",
  work: "work",
  why: "why",
  book: "contact",
};

export const Header = (): ReactElement => {
  const { dictionary } = useLocale();
  const {
    isMenuOpen,
    setMenuOpen,
    toggleMenu,
    isHeaderScrolled,
    isHeaderHidden,
    activeSection,
  } = useUi();

  useHeaderScroll();
  useActiveSection();
  useBodyScrollLock();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setMenuOpen]);

  return (
    <header
      id="top"
      className={`site-header${isHeaderScrolled ? " sc" : ""}${isHeaderHidden ? " hd" : ""}`}
    >
      <Logo />
      <button
        type="button"
        className={`mb${isMenuOpen ? " o" : ""}`}
        aria-label={isMenuOpen ? dictionary.nav.closeMenu : dictionary.nav.openMenu}
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
      >
        <span />
        <span />
      </button>
      <nav
        className={`site-nav${isMenuOpen ? " o" : ""}`}
        aria-label={dictionary.nav.ariaMain}
      >
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={activeSection === item.id ? "on" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {dictionary.nav[NAV_LABELS[item.id]]}
              </a>
            </li>
          ))}
          <li>
            <BookCallButton
              label={dictionary.nav.bookNow}
              onClick={() => setMenuOpen(false)}
            />
          </li>
        </ul>
      </nav>
    </header>
  );
};
