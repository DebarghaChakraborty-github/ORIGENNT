import { DM_Mono } from "next/font/google";

/** DM Mono ital,wght@0,300;0,400;0,500;1,300 — insights. */
export const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-mono",
  display: "swap",
  preload: false,
});
