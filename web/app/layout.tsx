import type { Metadata } from "next";
import PageLoader from "@/components/layout/PageLoader";
import "./globals.css";

// No metadataBase on purpose: with it, Next rewrites "https://origennt.com/" to "https://origennt.com".
// Pages copy their canonical / og:url / og:image word for word as absolute URLs (plan section 4).
export const metadata: Metadata = {
  title: { default: "ORIGENNT", template: "%s" },
};

/*
 * Root layout: only what every page shares (the seal loader). Navigation depends on which family the
 * old page belonged to, so it lives in route-group layouts:
 *   app/(site)/        pages with the homepage header + footer (index, careers, contact_us, enquiry, gci, partner program)
 *   app/(sidebar)/     pages with the dark left sidebar (29 old pages)
 *   app/(standalone)/  pages with their own one-off chrome (insights, campus-ambassador, studio, …)
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
