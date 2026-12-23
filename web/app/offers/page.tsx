import type { Metadata } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { island } from "./_legacy/island";
import s from "./page.module.css";

export const metadata: Metadata = { title: island.title, alternates: { canonical: "https://origennt.com/offers" } };

/**
 * /offers (was offers/index.html). Legacy island (D14): old markup + old script unchanged. The page already
 * called /api/offers/create-order and /api/offers/verify-payment — those routes now exist (they 404 on the
 * live site). CSS: scripts/legacy/offers.port.json.
 */
export default function Page() {
  return <LegacyIsland id="offers" island={island} className={s.offersPage} />;
}
