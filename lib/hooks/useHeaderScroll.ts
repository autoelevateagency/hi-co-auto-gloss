"use client";

import { useEffect, useRef } from "react";

import { useUi } from "@/context/UiContext";

const SCROLL_THRESHOLD = 40;
const DIRECTION_DELTA = 6;

export const useHeaderScroll = (): void => {
  const { setHeaderScrolled, setHeaderHidden, isMenuOpen } = useUi();
  const lastYRef = useRef(0);

  useEffect(() => {
    const onScroll = (): void => {
      const y = window.scrollY;
      const lastY = lastYRef.current;
      const delta = y - lastY;

      setHeaderScrolled(y > SCROLL_THRESHOLD);

      if (isMenuOpen) {
        setHeaderHidden(false);
        lastYRef.current = y;
        return;
      }

      if (y <= SCROLL_THRESHOLD) {
        setHeaderHidden(false);
      } else if (Math.abs(delta) >= DIRECTION_DELTA) {
        setHeaderHidden(delta > 0);
      }

      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [setHeaderScrolled, setHeaderHidden, isMenuOpen]);
};
