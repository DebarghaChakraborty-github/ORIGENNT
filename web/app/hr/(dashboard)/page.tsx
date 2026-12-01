import type { Metadata } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { island } from "./_legacy/island";
import s from "./page.module.css";

export const metadata: Metadata = { title: island.title };

/**
 * /hr — HR dashboard (was ORIGENNT-HR/index.html, live at https://hr.origennt.com/). Only reachable with a
 * valid session: proxy.ts redirects to /hr/login otherwise (D16). Legacy island (D14): old markup + index.js
 * unchanged except paths (/api/hr/auth/session, /hr/login) and the production-host check (D16).
 * CSS: index.css via scripts/legacy/hr.port.json.
 */
export default function Page() {
  return <LegacyIsland id="hr" island={island} className={s.hrDashboardPage} />;
}
