export type MediaKind = "image" | "video";

export type MediaAsset = {
  src: string;
  kind: MediaKind;
  alt: string;
  poster?: string;
};

export const MEDIA = {
  heroBackground: {
    src: "/assets/gloss-finish-showcase.mp4",
    kind: "video",
    alt: "HI-CO Auto Gloss finish showcase",
    poster: "/assets/hero-audi-rs3-exterior.jpg",
  },
  heroExterior: {
    src: "/assets/hero-audi-rs3-exterior.jpg",
    kind: "image",
    alt: "Audi RS3 with a deep gloss exterior finish",
  },
  brandGrille: {
    src: "/assets/brand-rs3-grille-gloss.jpg",
    kind: "image",
    alt: "Close-up of polished RS3 grille and paint gloss",
  },
  interiorAudiCabin: {
    src: "/assets/interior-audi-cabin.jpg",
    kind: "image",
    alt: "Detailed Audi cabin and leather seats",
  },
  interiorAudiHoneycomb: {
    src: "/assets/interior-audi-honeycomb.jpg",
    kind: "image",
    alt: "Audi S-line interior with honeycomb leather seats",
  },
  interiorBmwCabin: {
    src: "/assets/interior-bmw-m-cabin.jpg",
    kind: "image",
    alt: "Freshly detailed BMW M cabin",
  },
  processFoam: {
    src: "/assets/process-foam-tesla.mp4",
    kind: "video",
    alt: "Snow foam wash bringing a Tesla back to a deep finish",
  },
  glossShowcase: {
    src: "/assets/gloss-finish-showcase.mp4",
    kind: "video",
    alt: "Gloss finish showcase from HI-CO Auto Gloss",
  },
  workLineup: {
    src: "/assets/work-lineup.mp4",
    kind: "video",
    alt: "HI-CO lineup of freshly detailed vehicles",
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA;
