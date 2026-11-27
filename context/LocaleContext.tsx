"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

import { DICTIONARY, type DictionaryShape, type Locale } from "@/data/dictionary";

type LocaleContextValue = {
  locale: Locale;
  dictionary: DictionaryShape;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  children: ReactNode;
  initialLocale?: Locale;
};

export const LocaleProvider = ({
  children,
  initialLocale = "EN",
}: LocaleProviderProps): ReactElement => {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const dir = locale === "UR" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale === "UR" ? "ur" : "en-AU";
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dictionary: DICTIONARY[locale],
      setLocale,
      dir,
    }),
    [locale, dir],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

export const useLocale = (): LocaleContextValue => {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return context;
};
