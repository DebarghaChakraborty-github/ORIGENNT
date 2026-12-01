import Link from "next/link";
import PageLoader from "@/components/layout/PageLoader";
import s from "./not-found.module.css";

export const metadata = { title: "Page not found | ORIGENNT", robots: "noindex" };

/** 404. During the migration this also catches links to pages whose phase has not landed yet. */
export default function NotFound() {
  return (
    <>
      <PageLoader />
      <main className={s.page}>
        <div>
          <div className={s.kicker}>404 · Page not found</div>
          <h1 className={s.title}>This page isn’t here yet.</h1>
          <p className={s.text}>
            The page may have moved, or it has not been rebuilt in the new site yet. Head back to the homepage to keep
            exploring ORIGENNT.
          </p>
          <Link className={s.link} href="/">
            Back to ORIGENNT →
          </Link>
        </div>
      </main>
    </>
  );
}
