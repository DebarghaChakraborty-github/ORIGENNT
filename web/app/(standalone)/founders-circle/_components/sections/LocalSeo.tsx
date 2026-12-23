import Link from "next/link";
// LOCAL SEO / BREADCRUMB
export default function LocalSeo() {
  return (
    <>
      <section aria-labelledby="fc-local-seo-title" className="fc-local-seo">
        <div className="container">
          <nav aria-label="Breadcrumb" className="fc-breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Founders’ Circle</span>
          </nav>
          <div className="fc-local-seo-inner">
            <div>
              <p className="fc-kicker">Founder community · Bhubaneswar, Odisha</p>
              <h2 id="fc-local-seo-title">Founders’ Circle in Bhubaneswar for business owners and leaders</h2>
            </div>
            <div className="fc-local-seo-copy">
              <p>
                ORIGENNT Founders’ Circle brings founders, entrepreneurs, SME owners and senior professionals together
                for curated business roundtables in Bhubaneswar, Odisha. The Friday format creates space for founder
                networking, peer learning and practical discussion about business strategy, operations, people and
                growth. Applicants may come from Bhubaneswar, Cuttack and across Odisha; participation is curated, and
                attendance must be confirmed for each session.
              </p>
              <div className="fc-local-link-row">
                <a href="#who-its-for">
                  Who the Circle is for <span aria-hidden="true">↗</span>
                </a>{" "}
                <a href="#roundtable-format">
                  Explore the session format <span aria-hidden="true">↗</span>
                </a>{" "}
                <a href="#payments">
                  View fees <span aria-hidden="true">↗</span>
                </a>{" "}
                <Link href="/contact-us">
                  Contact ORIGENNT <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
