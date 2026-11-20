import { Libre_Baskerville } from "next/font/google";

/** Libre Baskerville ital,wght@0,400;0,700;1,400 — the sidebar pages. */
export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
  preload: false,
});
