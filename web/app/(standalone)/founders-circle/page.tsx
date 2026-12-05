import Link from "next/link";
import type { Metadata, Viewport } from "next";
import LegacyRazorpayScript from "@/components/integrations/LegacyRazorpayScript";
import FcCheckout from "./_components/FcCheckout";
import FcNav from "./_components/FcNav";
import FoundersEffects from "./_components/FoundersEffects";
import { jsonLd } from "./_components/jsonLd";
import Circle from "./_components/sections/Circle";
import Experience from "./_components/sections/Experience";
import Faq from "./_components/sections/Faq";
import Footer from "./_components/sections/Footer";
import Hero from "./_components/sections/Hero";
import LocalSeo from "./_components/sections/LocalSeo";
import MarketContext from "./_components/sections/MarketContext";
import Payments from "./_components/sections/Payments";
import Process from "./_components/sections/Process";
import RoundtableFormat from "./_components/sections/RoundtableFormat";
import SmeContact from "./_components/sections/SmeContact";
import WhoItsFor from "./_components/sections/WhoItsFor";
import s from "./page.module.css";

// <head> of the old founders_circle.html, word for word, except canonical/og:url (were the www .html URL; Phase 6: new clean URL).
const title = "Founders’ Circle in Bhubaneswar | ORIGENNT";
const url = "https://origennt.com/founders-circle";
const ogImage = "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&h=630&q=85";

export const metadata: Metadata = {
  title,
  description:
    "Founders’ Circle by ORIGENNT: curated founder networking and business roundtables in Bhubaneswar, Odisha. Annual membership ₹49,999; meetup ₹1,499.",
  applicationName: "ORIGENNT Founders' Circle",
  authors: [{ name: "ORIGENNT Private Limited" }],
  formatDetection: { telephone: false },
  robots: "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1",
  alternates: { canonical: url, languages: { "en-IN": url } },
  icons: {
    icon: [
      { url: "/images/founders-circle/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/images/founders-circle/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/images/founders-circle/icon-16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: [{ url: "/images/founders-circle/icon-32.png" }],
    apple: [{ url: "/images/founders-circle/apple-touch-icon-180.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "ORIGENNT",
    title,
    description:
      "Curated founder networking and business roundtables in Bhubaneswar, Odisha. Explore membership and individual meetup options.",
    url,
    images: [{ url: ogImage }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Curated founder networking and business roundtables in Bhubaneswar, Odisha. Explore membership and meetup options.",
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080808",
};

/**
 * /founders-circle (was founders_circle.html). CSS (4 style blocks) is in page.module.css, generated from
 * scripts/legacy/founders-circle.port.json. The old page-loader.js is replaced by the shared PageLoader (group layout).
 */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <LegacyRazorpayScript />
      <a className={`fc-skip-link ${s.foundersCirclePage}`} href="#main">
        Skip to main content
      </a>
      <div className="fc-utility">
        <div className="container">
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span>ORIGENNT PRIVATE LIMITED</span>
            <span>Bhubaneswar, India</span>
          </div>
          <div className="fc-utility-right" style={{ display: "flex", gap: "18px", alignItems: "center" }}>
            <Link href="/contact-us">Contact ORIGENNT</Link>
            <span>Founders’ Circle</span>
          </div>
        </div>
      </div>
      <FcNav />
      <main id="main">
        <Hero />
        <LocalSeo />
        <Circle />
        <MarketContext />
        <WhoItsFor />
        <RoundtableFormat />
        <Experience />
        <Payments />
        <Process />
        <Faq />
        <SmeContact />
      </main>
      <Footer />
      <div aria-label="Quick payment access" className="fc-mobile-bar">
        <div>
          <span>Founders’ Circle</span>
          <strong>₹49,999 / year</strong>
        </div>
        <a className="fc-button fc-button-primary" href="#payments">
          Payment options
        </a>
      </div>
      <FcCheckout />
      {/* appended to <body> by the old motion script; width set by FoundersEffects */}
      <div className="fc-motion-progress">
        <span></span>
      </div>
      <FoundersEffects />
    </>
  );
}
