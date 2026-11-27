import { MEDIA, type MediaKey } from "@/data/media";

export const SITE = {
  name: "HI-CO Auto Gloss",
  instagramUrl: "https://www.instagram.com/hicoautogloss/",
  instagramHandle: "@hicoautogloss",
  areaServed: "Sydney, NSW, Australia",
  canonical: "https://www.instagram.com/hicoautogloss/",
} as const;

export const CONTACTS = [
  {
    name: "Isaiah",
    phone: "0450 423 660",
    tel: "tel:+61450423660",
  },
  {
    name: "Howard",
    phone: "0450 709 602",
    tel: "tel:+61450709602",
  },
] as const;

export type NavItemId = "hero" | "services" | "work" | "why" | "book";

export const NAV_ITEMS: ReadonlyArray<{ id: NavItemId; href: string }> = [
  { id: "hero", href: "#hero" },
  { id: "services", href: "#services" },
  { id: "work", href: "#work" },
  { id: "why", href: "#why" },
  { id: "book", href: "#book" },
] as const;

export type VehicleTierId = "hatch" | "suv" | "ute";

export const VEHICLE_TIERS: ReadonlyArray<VehicleTierId> = [
  "hatch",
  "suv",
  "ute",
] as const;

export type ServiceId = "exterior" | "interior" | "full";

export type ServiceItem = {
  id: ServiceId;
  index: string;
  mobile: boolean;
  popular: boolean;
  priceFrom: number;
  prices: Record<VehicleTierId, number>;
  included: ReadonlyArray<{ key: string; count: number }>;
  hasSteamNote?: boolean;
};

export const SERVICES: ReadonlyArray<ServiceItem> = [
  {
    id: "exterior",
    index: "01",
    mobile: true,
    popular: false,
    priceFrom: 90,
    prices: { hatch: 90, suv: 120, ute: 125 },
    included: [{ key: "whatsIncluded", count: 10 }],
  },
  {
    id: "interior",
    index: "02",
    mobile: true,
    popular: false,
    priceFrom: 150,
    prices: { hatch: 150, suv: 180, ute: 185 },
    included: [{ key: "whatsIncluded", count: 18 }],
    hasSteamNote: true,
  },
  {
    id: "full",
    index: "03",
    mobile: false,
    popular: true,
    priceFrom: 220,
    prices: { hatch: 220, suv: 250, ute: 290 },
    included: [
      { key: "exterior", count: 11 },
      { key: "interior", count: 14 },
    ],
  },
] as const;

export type ExtraId = "ceramic" | "headlight";

export type ExtraItem = {
  id: ExtraId;
  priceFrom?: number;
  priceFixed?: number;
  benefitCount: number;
};

export const EXTRAS: ReadonlyArray<ExtraItem> = [
  {
    id: "ceramic",
    priceFrom: 40,
    benefitCount: 5,
  },
  {
    id: "headlight",
    priceFixed: 100,
    benefitCount: 4,
  },
] as const;

export type WorkTileId = "b" | "c" | "d" | "e" | "f" | "h2" | "i";

export type WorkTile = {
  id: WorkTileId;
  labelKey: string;
  mediaKey: Exclude<
    MediaKey,
    "heroBackground" | "heroExterior" | "glossShowcase"
  >;
};

export const WORK_TILES: ReadonlyArray<WorkTile> = [
  { id: "b", labelKey: "work.tiles.b", mediaKey: "interiorBmwCabin" },
  { id: "c", labelKey: "work.tiles.c", mediaKey: "interiorAudiCabin" },
  { id: "d", labelKey: "work.tiles.d", mediaKey: "processFoam" },
  { id: "e", labelKey: "work.tiles.e", mediaKey: "interiorAudiHoneycomb" },
  { id: "f", labelKey: "work.tiles.f", mediaKey: "workLineup" },
  { id: "h2", labelKey: "work.tiles.h2", mediaKey: "interiorAudiHoneycomb" },
  { id: "i", labelKey: "work.tiles.i", mediaKey: "brandGrille" },
] as const;

export const SECTION_MEDIA = {
  hero: MEDIA.heroBackground,
} as const;

export type WhyPointId = "mobile" | "attention" | "trust";

export const WHY_POINTS: ReadonlyArray<{ id: WhyPointId }> = [
  { id: "mobile" },
  { id: "attention" },
  { id: "trust" },
] as const;
