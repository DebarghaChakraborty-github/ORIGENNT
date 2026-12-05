import { Libre_Baskerville } from "next/font/google";

/** Libre Baskerville wght@400;700 (no italic) — HR login (ORIGENNT-HR/login.html). */
export const libreBaskerville400to700 = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville-400-700",
  display: "swap",
  preload: false,
});
