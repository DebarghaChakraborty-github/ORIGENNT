import type { Metadata } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { inter400to800 } from "@/lib/inter-400-800";
import { libreBaskerville400to700 } from "@/lib/libre-baskerville-400-700";
import { island } from "./_legacy/island";
import s from "./page.module.css";

export const metadata: Metadata = { title: island.title };

/**
 * https://hr.origennt.com/login.html (was ORIGENNT-HR/login.html; served at /login.html by a rewrite in
 * next.config.ts). Legacy island (D14): old markup + login.js completely unchanged. `Cache-Control: no-store`
 * as in the old vercel.json (next.config.ts). CSS: login.css via scripts/legacy/hr-login.port.json.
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
