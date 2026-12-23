import PageLoader from "@/components/layout/PageLoader";

/** Pages with the dark left sidebar (each page renders SidebarShell itself). Only adds the seal loader (moved out of the root layout in Phase 5, so the sub-apps don't get it). */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageLoader />
      {children}
    </>
  );
}
