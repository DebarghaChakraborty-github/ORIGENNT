import type { Metadata } from "next";
import PageLoader from "@/components/layout/PageLoader";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import "./globals.css";

// No metadataBase on purpose: with it, Next rewrites "https://origennt.com/" to "https://origennt.com".
// Pages copy their canonical / og:url / og:image word for word as absolute URLs (plan section 4).
export const metadata: Metadata = {
  title: { default: "ORIGENNT", template: "%s" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <PageLoader />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
