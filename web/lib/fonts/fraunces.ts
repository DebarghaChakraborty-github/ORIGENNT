import { Fraunces } from "next/font/google";

/** Fraunces ital,wght@0,500;0,600;1,400 — studio. */
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});
