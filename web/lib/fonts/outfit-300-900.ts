import { Outfit } from "next/font/google";

/** Outfit wght@300..900 — growth, growth_v2, business-registration, growth-leak-audit, management-consulting_, web_digital, web_digital_v2. */
export const outfit300to900 = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});
