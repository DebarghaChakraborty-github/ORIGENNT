import PageLoader from "@/components/layout/PageLoader";

/** Pages with their own one-off chrome. Only adds the seal loader (moved out of the root layout in Phase 5, so the sub-apps don't get it). */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageLoader />
      {children}
    </>
  );
}
