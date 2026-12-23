import { DM_Sans } from "next/font/google";

/** DM Sans ital,opsz,wght@0,9..40,300..700;1,9..40,400 — affiliate (variable font with the optical-size axis, both styles). */
export const dmSansItalic = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: false,
});
