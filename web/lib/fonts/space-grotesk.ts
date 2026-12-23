import { Space_Grotesk } from "next/font/google";

/** Space Grotesk wght@400;500;600;700 — studio. */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
});
