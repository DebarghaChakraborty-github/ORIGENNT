import PageLoader from "@/components/layout/PageLoader";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

/** Pages that used the homepage's top header + footer in the old site. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <PageLoader />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
