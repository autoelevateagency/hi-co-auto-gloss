export const SITE = {
  name: "HI-CO Auto Gloss",
  instagramUrl: "https://www.instagram.com/hicoautogloss/",
  instagramHandle: "@hicoautogloss",
  areaServed: "Sydney, NSW, Australia",
  canonical: "https://www.instagram.com/hicoautogloss/",
} as const;

export type NavItemId = "hero" | "services" | "work" | "why" | "book";

export const NAV_ITEMS: ReadonlyArray<{ id: NavItemId; href: string }> = [
  { id: "hero", href: "#hero" },
  { id: "services", href: "#services" },
  { id: "work", href: "#work" },
  { id: "why", href: "#why" },
  { id: "book", href: "#book" },
] as const;

export type ServiceId = "exterior" | "interior" | "full";

export type ServiceItem = {
  id: ServiceId;
  price: number;
  layout: "s1" | "s2" | "s3";
  photoLabelKey: string;
};

export const SERVICES: ReadonlyArray<ServiceItem> = [
  {
    id: "exterior",
    price: 70,
    layout: "s1",
    photoLabelKey: "services.exterior.photoLabel",
  },
  {
    id: "interior",
    price: 100,
    layout: "s2",
    photoLabelKey: "services.interior.photoLabel",
  },
  {
    id: "full",
    price: 220,
    layout: "s3",
    photoLabelKey: "services.full.photoLabel",
  },
] as const;

export type WorkTileId = "a" | "b" | "c" | "d" | "e" | "f" | "h2" | "i";

export const WORK_TILES: ReadonlyArray<{ id: WorkTileId; labelKey: string }> = [
  { id: "a", labelKey: "work.tiles.a" },
  { id: "b", labelKey: "work.tiles.b" },
  { id: "c", labelKey: "work.tiles.c" },
  { id: "d", labelKey: "work.tiles.d" },
  { id: "e", labelKey: "work.tiles.e" },
  { id: "f", labelKey: "work.tiles.f" },
  { id: "h2", labelKey: "work.tiles.h2" },
  { id: "i", labelKey: "work.tiles.i" },
] as const;

export type WhyPointId = "mobile" | "attention" | "trust";

export const WHY_POINTS: ReadonlyArray<{ id: WhyPointId }> = [
  { id: "mobile" },
  { id: "attention" },
  { id: "trust" },
] as const;
