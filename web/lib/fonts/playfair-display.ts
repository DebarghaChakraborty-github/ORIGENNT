import { Playfair_Display } from "next/font/google";

/** Playfair Display ital,wght@0,400;0,500;0,700;1,400;1,500 — insights. */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
  preload: false,
});
