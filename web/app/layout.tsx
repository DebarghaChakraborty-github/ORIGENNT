import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// No metadataBase on purpose: with it, Next rewrites "https://origennt.com/" to "https://origennt.com".
// Pages copy their canonical / og:url / og:image word for word as absolute URLs (plan section 4).
export const metadata: Metadata = {
  title: { default: "ORIGENNT", template: "%s" },
};

/*
 * Root layout: only <html> and <body>. The seal loader (PageLoader) and navigation depend on which family the
 * old page belonged to, so they live in route-group layouts:
 *   app/(site)/        pages with the homepage header + footer (index, careers, contact_us, enquiry, gci, partner program)
 *   app/(sidebar)/     pages with the dark left sidebar (29 old pages)
 *   app/(standalone)/  pages with their own one-off chrome (insights, campus-ambassador, studio, …)
 *   app/offers                         the Phase 5 offers page — never had the seal loader, so no group layout
 * suppressHydrationWarning: legacy-island pages (D14) may set classes on <html>/<body> before hydration.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
