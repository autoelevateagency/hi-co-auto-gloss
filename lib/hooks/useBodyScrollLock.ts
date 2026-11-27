"use client";

import { useEffect } from "react";

import { useUi } from "@/context/UiContext";

export const useBodyScrollLock = (): void => {
  const { isMenuOpen } = useUi();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);
};
