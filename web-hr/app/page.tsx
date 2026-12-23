import type { Metadata } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { island } from "./_legacy/island";
import s from "./page.module.css";

export const metadata: Metadata = { title: island.title };

/**
 * https://hr.origennt.com/ and /index.html — HR dashboard (was ORIGENNT-HR/index.html). Only served with a
 * valid session: proxy.ts redirects to /login.html otherwise (D16). Legacy island (D14): old markup + index.js
 * completely unchanged.
 * CSS: index.css via scripts/legacy/hr.port.json.
 */
export default function Page() {
  return <LegacyIsland id="hr" island={island} className={s.hrDashboardPage} />;
}
