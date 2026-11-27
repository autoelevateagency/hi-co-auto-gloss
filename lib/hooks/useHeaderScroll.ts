"use client";

import { useEffect } from "react";

import { useUi } from "@/context/UiContext";

export const useHeaderScroll = (): void => {
  const { setHeaderScrolled } = useUi();

  useEffect(() => {
    const onScroll = (): void => {
      setHeaderScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [setHeaderScrolled]);
};
