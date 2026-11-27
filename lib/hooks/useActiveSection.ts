"use client";

import { useEffect } from "react";

import { useUi } from "@/context/UiContext";
import type { NavItemId } from "@/data/site";

const SECTION_IDS: NavItemId[] = ["hero", "services", "work", "why", "book"];

export const useActiveSection = (): void => {
  const { setActiveSection } = useUi();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const id = entry.target.id as NavItemId;
          setActiveSection(id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [setActiveSection]);
};
