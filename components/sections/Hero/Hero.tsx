"use client";

import type { ReactElement } from "react";

import { BookCallButton } from "@/components/BookCallButton/BookCallButton";
import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_MEDIA } from "@/data/site";

export const Hero = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.hero;

  return (
    <section id="hero" aria-label={t.ariaLabel}>
      <PhotoSlot label={t.photoLabel} media={SECTION_MEDIA.hero} />
      <div className="loc">{t.location}</div>
      <div>
        <h1>
          <span>{t.line1}</span>
          <span>{t.line2}</span>
          <span>{t.line3}</span>
        </h1>
        <div className="hb">
          <p>{t.copy}</p>
          <div>
            <BookCallButton label={t.bookCta} />
            <a className="btn s" href="#services">
              {t.exploreCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
