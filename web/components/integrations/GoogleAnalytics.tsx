import Script from "next/script";

/** Measurement ID the old pages use (9 of 40 old pages load it; see docs/MIGRATION_LOG.md). */
export const GA_MEASUREMENT_ID = "G-PBCDJ7Y3JQ";

/**
 * Google Analytics (gtag.js), exactly as the old pages loaded it. Render it on the pages that had it.
 * Whether to load it site-wide instead is an open decision (MIGRATION_LOG §2).
 */
export default function GoogleAnalytics({ id = GA_MEASUREMENT_ID }: { id?: string }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
