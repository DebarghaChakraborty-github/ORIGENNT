import { Outfit } from "next/font/google";

/** Outfit wght@300;400;500;600;700 — our-approach, organizational-design, terms-of-use, insight. */
export const outfit300to700 = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});
