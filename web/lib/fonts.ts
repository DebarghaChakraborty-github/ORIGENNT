import { Cormorant_Garamond, Inter, Libre_Baskerville, Playfair_Display } from "next/font/google";

/*
 * The four web fonts the old pages load from Google Fonts, self-hosted through next/font.
 *
 * Opt-in per page, NOT in the root layout: next/font registers @font-face rules under the real family
 * names ("Inter", "Libre Baskerville", …) as soon as this module is imported, and the old pages refer
 * to those names directly. The old homepage loads none of them — its "Inter" falls back to the
 * visitor's system font — so importing Inter site-wide made the homepage text wider.
 *
 * In a page that used e.g. Libre Baskerville:
 *   import { libreBaskerville } from "@/lib/fonts";
 *   <main className={`${libreBaskerville.variable} ${s.page}`}>   // and/or libreBaskerville.className
 * then in its CSS Module: font-family: var(--font-libre-baskerville), Georgia, serif;
 */
export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
  preload: false,
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false,
});

export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
  preload: false,
});
