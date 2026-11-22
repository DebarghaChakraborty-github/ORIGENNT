import type { Metadata, Viewport } from "next";
import ZohoSalesIQ from "@/components/integrations/ZohoSalesIQ";
import EnquiryCookieConsent from "./_components/EnquiryCookieConsent";
import EnquiryEffects from "./_components/EnquiryEffects";
import { jsonLd } from "./_components/jsonLd";
import Web3FormsClient from "@/components/integrations/Web3FormsClient";
import EnquiryContext from "./_components/sections/EnquiryContext";
import FormPanel from "./_components/sections/FormPanel";
import Hero from "./_components/sections/Hero";
import IntroBand from "./_components/sections/IntroBand";
import PhotoBand from "./_components/sections/PhotoBand";
import s from "./page.module.css";

// <head> of the old enquiry.html, word for word (canonical / og:url copied as-is).
const ogImage = "https://origennt.com/assets/origennt-logo-transparent.png";

export const metadata: Metadata = {
  title: "Send an Enquiry | ORIGENNT Consulting & Implementation",
  description:
    "Send an enquiry to ORIGENNT about strategy, organisation, operations, growth, digital, AI, governance or implementation. Enquiries welcome from India, the UAE, GCC and international markets.",
  applicationName: "ORIGENNT",
  authors: [{ name: "ORIGENNT Private Limited" }],
  publisher: "ORIGENNT Private Limited",
  referrer: "strict-origin-when-cross-origin",
  robots: "index,follow,max-image-preview:large",
  alternates: { canonical: "https://origennt.com/send-an-enquiry.html" },
  icons: {
    icon: [{ url: "/origennt-icon-64.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/origennt-icon-64.png", sizes: "64x64" }],
  },
  openGraph: {
    type: "website",
    siteName: "ORIGENNT",
    title: "Send an Enquiry | ORIGENNT",
    description:
      "Describe your business challenge and the support you need. ORIGENNT will review your enquiry and identify an appropriate next step.",
    url: "https://origennt.com/send-an-enquiry.html",
    images: [{ url: ogImage, alt: "ORIGENNT — Structure. Intelligence. Implementation." }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact ORIGENNT | Business Enquiries",
    description:
      "Discuss business strategy, operations, workforce and implementation needs with ORIGENNT. Enquiries welcome from India, the UAE, GCC and international markets.",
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
 * /enquiry (was enquiry.html). CSS (32 style blocks + the homepage's Tailwind CDN capture) is in
 * page.module.css, scoped by `s.enquiryPage` on <main>. Header/footer come from the (site) layout.
 */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <main id="main" className={s.enquiryPage} data-legacy-chrome>
        <section aria-labelledby="enquiry-title" className="enquiry-page" id="contact-page">
          <Hero />
          <div className="contact-content enquiry-content">
            <PhotoBand />
            <IntroBand />
            <div className="enquiry-layout">
              <EnquiryContext />
              <FormPanel />
            </div>
          </div>
        </section>
      </main>
      <EnquiryCookieConsent />
      <Web3FormsClient />
      <EnquiryEffects />
      <ZohoSalesIQ />
    </>
  );
}
