import type { Metadata, Viewport } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { caveat600 } from "@/lib/caveat-600";
import { plusJakartaSans } from "@/lib/plus-jakarta-sans";
import { island } from "./_legacy/island";
import s from "./page.module.css";

// Head of the old launchpad/index.html: every meta/link tag is rendered verbatim by LegacyIsland.
export const metadata: Metadata = { title: island.title };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * https://launchpad.origennt.com/ (was launchpad/index.html). Legacy island (D14): old markup + old script
 * unchanged — the APIs it calls (/api/create-order, /api/verify-payment, /api/resume) are at the same paths
 * in this app. Config: scripts/legacy/launchpad.island.json; CSS: scripts/legacy/launchpad.port.json.
 */
export default function Page() {
  return (
    <LegacyIsland
      id="launchpad"
      island={island}
      className={`${s.launchpadPage} ${plusJakartaSans.variable} ${caveat600.variable}`}
    />
  );
}
