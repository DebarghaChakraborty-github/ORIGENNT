// GOOGLE REVIEWS — native Google Maps source; no fabricated review copy or rating
export default function GoogleReviews() {
  return (
    <section id="orx-google-reviews" aria-labelledby="orx-google-reviews-title">
      <div className="orx-review-shell">
        <div className="orx-review-head">
          <div>
            <div className="orx-review-kicker">Independent client feedback</div>
            <h2 id="orx-google-reviews-title">Reputation belongs to the people we work with.</h2>
          </div>
          <p className="orx-review-intro">
            Explore ORIGENNT on Google to read the latest public feedback, check the business listing, and share your
            own experience. Reviews and ratings remain on Google, where they can be verified at the source.
          </p>
        </div>
        <div className="orx-review-layout">
          <div className="orx-review-map" aria-label="ORIGENNT Google Maps business listing">
            <iframe
              title="Find ORIGENNT on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=ORIGENNT%20Private%20Limited%20Bhubaneswar%20Odisha&output=embed"
              allowFullScreen
            ></iframe>
          </div>
          <div className="orx-review-source">
            <div>
              <div className="orx-google-brand">
                <span className="orx-google-mark" aria-hidden="true">
                  <span>G</span>
                </span>
                <span>Google Business Profile</span>
              </div>
              <h3>
                Read the reviews.
                <br />
                Make your own call.
              </h3>
              <p>
                We don’t publish anonymous or unverified quotes here. Use Google to see the current listing and the
                feedback available there, directly from the source.
              </p>
              <div className="orx-review-actions">
                <a
                  className="orx-review-btn"
                  href="https://www.google.com/maps/search/?api=1&query=ORIGENNT%20Private%20Limited%20Bhubaneswar%20Odisha"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read Google reviews <span aria-hidden="true">↗</span>
                </a>{" "}
                <a
                  className="orx-review-btn secondary"
                  href="https://www.google.com/maps/search/?api=1&query=ORIGENNT%20Private%20Limited%20Bhubaneswar%20Odisha"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find us on Google Maps <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <p className="orx-review-note">
              Google controls the listing, ratings and review content. The embedded map and links may show search
              results if Google has not matched a verified business profile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
