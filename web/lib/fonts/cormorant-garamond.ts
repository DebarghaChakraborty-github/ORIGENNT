import { Cormorant_Garamond } from "next/font/google";

/** Cormorant Garamond — used by 3 Phase 4 pages; check their exact weights when migrating them. */
export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false,
});
