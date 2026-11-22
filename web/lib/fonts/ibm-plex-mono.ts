import { IBM_Plex_Mono } from "next/font/google";

/** IBM Plex Mono wght@400;500 — studio. */
export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: false,
});
