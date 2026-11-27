"use client";

import type { ReactElement } from "react";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { MEDIA } from "@/data/media";
import { SITE, WORK_TILES } from "@/data/site";

export const Work = (): ReactElement => {
  const { dictionary } = useLocale();
  const t = dictionary.work;

  return (
    <section id="work" className="sec">
      <span className="lab">{t.label}</span>
      <h2>{t.title}</h2>
      <div className="g">
        {WORK_TILES.map((tile) => (
          <PhotoSlot
            key={tile.id}
            label={t.tiles[tile.id]}
            media={MEDIA[tile.mediaKey]}
            light
            reveal
            className={tile.id}
          />
        ))}
      </div>
      <p className="note">
        {t.noteBefore}
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
          {t.noteLink}
        </a>
        {t.noteAfter}
      </p>
    </section>
  );
};
