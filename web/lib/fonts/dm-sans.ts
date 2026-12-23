import { DM_Sans } from "next/font/google";

/** DM Sans opsz,wght@9..40,300..600 — insights (variable font with the optical-size axis). */
export const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: false,
});
