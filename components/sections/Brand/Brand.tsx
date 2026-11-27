"use client";

import type { ReactElement } from "react";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";

export const Brand = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.statement;

  return (
    <section id="brand" className="sec" aria-label={t.ariaLabel}>
      <PhotoSlot label={t.photoLabel} reveal />
      <h2>
        <span>{t.line1}</span>
        <span>{t.line2}</span>
        <span>{t.line3}</span>
      </h2>
      <div className="bar" />
    </section>
  );
};
