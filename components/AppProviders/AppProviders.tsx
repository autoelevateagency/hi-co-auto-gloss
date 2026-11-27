"use client";

import type { ReactElement, ReactNode } from "react";

import { LocaleProvider } from "@/context/LocaleContext";
import { UiProvider } from "@/context/UiContext";

type AppProvidersProps = {
  children: ReactNode;
};

export const AppProviders = ({ children }: AppProvidersProps): ReactElement => {
  return (
    <LocaleProvider>
      <UiProvider>{children}</UiProvider>
    </LocaleProvider>
  );
};
