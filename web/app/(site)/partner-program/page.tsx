import type { Metadata, Viewport } from "next";
import { jsonLd } from "./_components/jsonLd";
import PartnerCookieConsent from "./_components/PartnerCookieConsent";
import PartnerEffects from "./_components/PartnerEffects";
import Web3FormsClient from "@/components/integrations/Web3FormsClient";
import Apply from "./_components/sections/Apply";
import Benefits from "./_components/sections/Benefits";
import Capital from "./_components/sections/Capital";
import CommercialModel from "./_components/sections/CommercialModel";
import Eligible from "./_components/sections/Eligible";
import Hero from "./_components/sections/Hero";
import MutualValue from "./_components/sections/MutualValue";
import Pathways from "./_components/sections/Pathways";
import Process from "./_components/sections/Process";
import s from "./page.module.css";

// <head> of the old origennt_partner_program.html, word for word (og/twitter/canonical copied as-is, even
// where they still describe the homepage).
const ogTitle = "ORIGENNT | Management Consulting & Business Implementation";
const ogDescription =
  "ORIGENNT delivers management consulting and business implementation for startups, MSMEs and growing organisations across strategy, operations, HR and technology.";
const ogImage = "https://origennt.com/assets/origennt-logo-transparent.png";

export const metadata: Metadata = {
  title: "ORIGENNT Partner Programme | B2B Partnerships & Strategic Alliances",
  description:
    "Explore B2B commercial partnerships, strategic alliances and venture collaboration with ORIGENNT. Build complementary capabilities, expand markets and create mutual value.",
  applicationName: "ORIGENNT",
  authors: [{ name: "ORIGENNT Private Limited" }],
  publisher: "ORIGENNT Private Limited",
  referrer: "strict-origin-when-cross-origin",
  robots: "index,follow,max-image-preview:large",
  alternates: { canonical: "https://origennt.com/partner-program" },
  icons: {
    icon: [{ url: "/origennt-icon-64.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/origennt-icon-64.png", sizes: "64x64" }],
  },
  openGraph: {
    type: "website",
    siteName: "ORIGENNT",
    title: ogTitle,
    description: ogDescription,
    url: "https://origennt.com/partner-program",
    images: [{ url: ogImage, alt: "ORIGENNT — Structure. Intelligence. Implementation." }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: [{ url: ogImage, alt: "ORIGENNT — Management Consulting and Business Implementation" }],
  },
  other: {
    language: "English",
    "geo.region": "IN-OD",
    "geo.placename": "Bhubaneswar, Odisha, India",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

/**
 * /partner-program (was origennt_partner_program.html). CSS (37 style blocks + the page's own Tailwind CDN
 * capture) is in page.module.css, scoped by `s.partnerProgramPage` on <main>. Header/footer come from the
 * (site) layout.
 */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <main className={`partner-page ${s.partnerProgramPage}`} id="top" data-legacy-chrome>
        <Hero />
        <MutualValue />
        <Eligible />
        <Pathways />
        <CommercialModel />
        <Benefits />
        <Process />
        <Capital />
        <Apply />
      </main>
      {/* Cookie preferences: essential storage only until the visitor makes a choice. */}
      <PartnerCookieConsent />
      <Web3FormsClient />
      <PartnerEffects />
    </>
  );
}
