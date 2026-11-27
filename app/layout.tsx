import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactElement } from "react";

import { AppProviders } from "@/components/AppProviders/AppProviders";
import { DICTIONARY } from "@/data/dictionary";
import { SITE } from "@/data/site";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "500", "800"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const meta = DICTIONARY.EN.meta;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: SITE.canonical,
  },
  openGraph: {
    title: meta.ogTitle,
    description: meta.ogDescription,
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E✨%3C/text%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDetailing",
  name: SITE.name,
  description: "Premium mobile car detailing in Sydney, NSW.",
  areaServed: SITE.areaServed,
  sameAs: [SITE.instagramUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">): ReactElement {
  return (
    <html lang="en-AU" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
