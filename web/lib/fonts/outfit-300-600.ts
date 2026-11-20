import { Outfit } from "next/font/google";

/** Outfit wght@300;400;500;600 — about, services, strategy, privacy-policy. */
export const outfit300to600 = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});
