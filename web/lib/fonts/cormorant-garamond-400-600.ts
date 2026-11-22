import { Cormorant_Garamond } from "next/font/google";

/** Cormorant Garamond ital,wght@0,400;0,500;0,600;1,400;1,500 — affiliate (+ italic 500) and studio. next/font loads every weight in both styles, so italic 500/600 may be extra. */
export const cormorantGaramond400to600 = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false,
});
