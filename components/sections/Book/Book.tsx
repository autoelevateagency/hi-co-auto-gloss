"use client";

import type { ReactElement } from "react";

import { useLocale } from "@/context/LocaleContext";
import { SITE } from "@/data/site";

export const Book = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.book;

  return (
    <section id="book" className="sec">
      <span className="lab">{t.label}</span>
      <h2>{t.title}</h2>
      <p className="l">{t.copy}</p>
      <div className="row">
        <a
          className="btn p"
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.bookCta}
        </a>
        <a
          className="btn s"
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.enquireCta}
        </a>
      </div>
      <p className="where">{t.where}</p>
    </section>
  );
};
