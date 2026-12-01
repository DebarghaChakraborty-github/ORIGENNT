import type { Metadata, Viewport } from "next";
import LegacyIsland from "@/components/legacy/LegacyIsland";
import { caveat600 } from "@/lib/fonts/caveat-600";
import { plusJakartaSans } from "@/lib/fonts/plus-jakarta-sans";
import { island } from "./_legacy/island";
import s from "./page.module.css";

// Head of the old launchpad/index.html: every meta/link tag is rendered verbatim by LegacyIsland.
export const metadata: Metadata = { title: island.title };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * /launchpad (was launchpad/index.html, live at https://launchpad.origennt.com/ — proxy.ts serves this page
 * there). Legacy island (D14): old markup + old script unchanged; only the 3 API paths now point at
 * /api/launchpad/* (scripts/legacy/launchpad.island.json). CSS: scripts/legacy/launchpad.port.json.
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
