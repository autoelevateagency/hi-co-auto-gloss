"use client";

import type { ReactElement, ReactNode } from "react";

import { LocaleProvider } from "@/context/LocaleContext";
import { UiProvider } from "@/context/UiContext";
import { useReveal } from "@/lib/hooks/useReveal";

type AppProvidersProps = {
  children: ReactNode;
};

const RevealBoot = ({ children }: { children: ReactNode }): ReactElement => {
  useReveal();
  return <>{children}</>;
};

export const AppProviders = ({ children }: AppProvidersProps): ReactElement => {
  return (
    <LocaleProvider>
      <UiProvider>
        <RevealBoot>{children}</RevealBoot>
      </UiProvider>
    </LocaleProvider>
  );
};
