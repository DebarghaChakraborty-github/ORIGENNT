import { Playfair_Display } from "next/font/google";

/** Playfair Display ital,wght@0,600;0,700;1,500 — studio. (Both styles at 500–700; extras unused.) */
export const playfairDisplay600to700 = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
  preload: false,
});
