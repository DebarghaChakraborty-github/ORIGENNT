import type { Metadata } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { inter400to800 } from "@/lib/fonts/inter-400-800";
import { libreBaskerville400to700 } from "@/lib/fonts/libre-baskerville-400-700";
import { island } from "./_legacy/island";
import s from "./page.module.css";

export const metadata: Metadata = { title: island.title };

/**
 * /hr/login (was ORIGENNT-HR/login.html, live at https://hr.origennt.com/login.html). Legacy island (D14):
 * old markup + login.js unchanged except the API paths (/api/hr/auth/*). `Cache-Control: no-store` is set
 * by proxy.ts, as the old vercel.json did. CSS: login.css via scripts/legacy/hr-login.port.json.
 */
export default function Page() {
  return (
    <LegacyIsland
      id="hr-login"
      island={island}
      className={`${s.hrLoginPage} ${inter400to800.variable} ${libreBaskerville400to700.variable}`}
    />
  );
}
