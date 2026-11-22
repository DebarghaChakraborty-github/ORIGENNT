import { DM_Serif_Display } from "next/font/google";

/** DM Serif Display (400) — studio. */
export const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-display",
  display: "swap",
  preload: false,
});
