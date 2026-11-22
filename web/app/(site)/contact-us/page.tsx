import type { Metadata, Viewport } from "next";
import Web3FormsClient from "@/components/integrations/Web3FormsClient";
import ZohoSalesIQ from "@/components/integrations/ZohoSalesIQ";
import { web3formsKey } from "@/lib/web3forms";
import ContactEffects from "./_components/ContactEffects";
import CookiePreferences from "./_components/CookiePreferences";
import { jsonLd } from "./_components/jsonLd";
import CalendarPanel from "./_components/sections/CalendarPanel";
import ContactDetails from "./_components/sections/ContactDetails";
import ContactHero from "./_components/sections/ContactHero";
import FormPanel from "./_components/sections/FormPanel";
import PhotoBand from "./_components/sections/PhotoBand";
import s from "./page.module.css";

// <head> of the old contact_us.html, word for word (canonical/og:url point at contact.html, as deployed).
const ogTitle = "Contact ORIGENNT | Business Enquiries";
const ogDescription =
  "Discuss business strategy, operations, workforce and implementation needs with ORIGENNT. Enquiries welcome from India, the UAE, GCC and international markets.";
const ogImage = "https://origennt.com/assets/origennt-logo-transparent.png";

export const metadata: Metadata = {
  title: "Contact ORIGENNT | India, UAE & GCC Business Enquiries",
  description:
    "Contact ORIGENNT for management consulting, business operations, workforce, technology and implementation enquiries from India, the UAE, GCC and international markets.",
  applicationName: "ORIGENNT",
  authors: [{ name: "ORIGENNT Private Limited" }],
  publisher: "ORIGENNT Private Limited",
  referrer: "strict-origin-when-cross-origin",
  robots: "index,follow,max-image-preview:large",
  alternates: { canonical: "https://origennt.com/contact.html" },
  icons: {
    icon: [{ url: "/origennt-icon-64.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/origennt-icon-64.png", sizes: "64x64" }],
  },
  openGraph: {
    type: "website",
    siteName: "ORIGENNT",
    title: ogTitle,
    description: ogDescription,
    url: "https://origennt.com/contact.html",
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
 * /contact-us (was contact_us.html). CSS (30 style blocks + the homepage Tailwind CDN capture) is in
 * page.module.css, generated from scripts/legacy/contact-us.port.json. Header/footer come from the (site) layout.
 */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <main id="main" className={s.contactUsPage} data-legacy-chrome>
        <section id="contact-page" aria-labelledby="contact-title">
          <ContactHero />
          <div className="contact-content">
            <PhotoBand />
            <div className="contact-layout">
              <ContactDetails />
              <FormPanel accessKey={web3formsKey()} />
              <CalendarPanel />
            </div>
          </div>
        </section>
      </main>
      <CookiePreferences />
      <Web3FormsClient />
      <ContactEffects />
      <ZohoSalesIQ />
    </>
  );
}
