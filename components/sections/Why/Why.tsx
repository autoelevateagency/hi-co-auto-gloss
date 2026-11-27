"use client";

import type { ReactElement } from "react";

import { useLocale } from "@/context/LocaleContext";
import { WHY_POINTS } from "@/data/site";

export const Why = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.why;

  return (
    <section id="why" className="sec">
      <span className="lab">{t.label}</span>
      <h2>{t.title}</h2>
      <div className="big">
        <b>{t.reviewsCount}</b>
        <div>
          <div className="stars" aria-label={t.starsAria}>
            ★★★★★
          </div>
          <p>{t.reviewsLabel}</p>
        </div>
      </div>
      <div>
        {WHY_POINTS.map((point) => (
          <div key={point.id} className="st">
            <h3>{t[point.id].title}</h3>
            <p>{t[point.id].copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
