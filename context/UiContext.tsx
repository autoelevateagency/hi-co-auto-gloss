"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { NavItemId } from "@/data/site";

type UiContextValue = {
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  isHeaderScrolled: boolean;
  setHeaderScrolled: (scrolled: boolean) => void;
  isHeaderHidden: boolean;
  setHeaderHidden: (hidden: boolean) => void;
  activeSection: NavItemId;
  setActiveSection: (id: NavItemId) => void;
};

const UiContext = createContext<UiContextValue | null>(null);

type UiProviderProps = {
  children: ReactNode;
};

export const UiProvider = ({ children }: UiProviderProps): React.ReactElement => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isHeaderScrolled, setHeaderScrolled] = useState(false);
  const [isHeaderHidden, setHeaderHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<NavItemId>("hero");

  const value = useMemo<UiContextValue>(
    () => ({
      isMenuOpen,
      setMenuOpen,
      toggleMenu: () => setMenuOpen((open) => !open),
      isHeaderScrolled,
      setHeaderScrolled,
      isHeaderHidden,
      setHeaderHidden,
      activeSection,
      setActiveSection,
    }),
    [isMenuOpen, isHeaderScrolled, isHeaderHidden, activeSection],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
};

export const useUi = (): UiContextValue => {
  const context = useContext(UiContext);

  if (!context) {
    throw new Error("useUi must be used within UiProvider");
  }

  return context;
};
