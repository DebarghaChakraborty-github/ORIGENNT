import type { Metadata, Viewport } from "next";
import { RevealObserver } from "@/components/ui/Reveal";
import { GciProvider } from "./_components/GciContext";
import GciEffects from "./_components/GciEffects";
import { jsonLd } from "./jsonLd";
import Benchmark from "./_sections/Benchmark";
import Hero from "./_sections/Hero";
import IndexIntro from "./_sections/IndexIntro";
import Markets from "./_sections/Markets";
import Methodology from "./_sections/Methodology";
import Results from "./_sections/Results";
import VisualMarquee from "./_sections/VisualMarquee";
import s from "./page.module.css";

// <head> of the old gci.html, word for word.
const ogImage = "https://origennt.com/assets/origennt-logo-transparent.png";

export const metadata: Metadata = {
  title: "Global Consulting Index | Company & Industry Intelligence | ORIGENNT",
  description:
    "Assess business readiness and compare company evidence with national and international industry benchmarks using the ORIGENNT Global Consulting Index.",
  applicationName: "ORIGENNT",
  authors: [{ name: "ORIGENNT Private Limited" }],
  publisher: "ORIGENNT Private Limited",
  robots: "index,follow",
  alternates: { canonical: "https://origennt.com/global-consulting-index.html" },
  icons: {
    icon: [{ url: "/origennt-icon-64.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/origennt-icon-64.png", sizes: "64x64" }],
  },
  openGraph: {
    type: "website",
    siteName: "ORIGENNT",
    title: "Global Consulting Index | ORIGENNT",
    description:
      "A structured lens for examining the conditions that make a business easier to lead, operate, scale and transform.",
    url: "https://origennt.com/global-consulting-index.html",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Consulting Index | ORIGENNT",
    description:
      "A structured lens for examining strategy, organisation, operations, workforce, technology and execution.",
    images: [ogImage],
  },
  other: {
    "geo.region": "IN-OD",
    "geo.placename": "Bhubaneswar, Odisha, India",
    language: "English",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

/**
 * /global-consulting-index (was gci.html). Page CSS (24 style blocks in order, plus the <style> the old
 * index script injected at runtime — see scripts/legacy/global-consulting-index.port.json) is in
 * page.module.css, scoped through `s.globalConsultingIndexPage` on <main>. Header, footer, loader and
 * their scripts are the shared site chrome.
 */
export default function GlobalConsultingIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <main id="main" className={s.globalConsultingIndexPage} data-legacy-chrome>
        <Hero />
        {/* ORIGENNT editorial image marquee: intentionally outside the untouched hero */}
        <VisualMarquee />
        <GciProvider>
          <IndexIntro />
          <Benchmark />
          <Markets />
          <Results />
        </GciProvider>
        <Methodology />
      </main>
      <RevealObserver />
      <GciEffects />
    </>
  );
}
