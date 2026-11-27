"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";

import type { MediaAsset } from "@/data/media";

type PhotoSlotProps = {
  label: string;
  media?: MediaAsset;
  light?: boolean;
  reveal?: boolean;
  className?: string;
};

export const PhotoSlot = ({
  label,
  media,
  light = false,
  reveal = false,
  className = "",
}: PhotoSlotProps): ReactElement => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(!reveal);
  const hasMedia = Boolean(media);

  useEffect(() => {
    if (!reveal || isRevealed) {
      return;
    }

    const node = rootRef.current;

    if (!node) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setIsRevealed(true);
      return;
    }

    const revealNow = (): void => {
      setIsRevealed(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealNow();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "48px 0px" },
    );

    observer.observe(node);
    const fallback = window.setTimeout(revealNow, 1800);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [reveal, isRevealed]);

  const classes = [
    "ph",
    light ? "lt" : "",
    reveal ? "rv" : "",
    isRevealed ? "in" : "",
    hasMedia ? "has" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} className={classes} data-label={label}>
      {media?.kind === "image" ? (
        <img className="ph-media" src={media.src} alt={media.alt} />
      ) : null}
      {media?.kind === "video" ? (
        <video
          className="ph-media"
          src={media.src}
          aria-label={media.alt}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      ) : null}
    </div>
  );
};
