"use client";

import type { ReactElement } from "react";

import { useLocale } from "@/context/LocaleContext";

type LogoProps = {
  href?: string;
};

export const Logo = ({ href = "#hero" }: LogoProps): ReactElement => {
  const { dictionary } = useLocale();

  return (
    <a className="logo" href={href} aria-label={dictionary.brand.homeAria}>
      <svg viewBox="0 0 30 30" aria-hidden="true">
        <path d="M3 3h6v10h12V3h6v24h-6V17H9v10H3z" fill="#C5CBD2" />
        <path d="M9 13h12v4H9z" fill="#2679D8" />
      </svg>
      <span>
        {dictionary.brand.name}
        <em>{dictionary.brand.tagline}</em>
      </span>
    </a>
  );
};
