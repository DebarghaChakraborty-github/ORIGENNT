import { Inter } from "next/font/google";

/** Inter wght@400;500;600;700;800 — HR login (ORIGENNT-HR/login.html). */
export const inter400to800 = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-400-800",
  display: "swap",
  preload: false,
});
