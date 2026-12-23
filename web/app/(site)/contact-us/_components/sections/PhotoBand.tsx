// PHOTO BAND
export default function PhotoBand() {
  return (
    <>
      <div className="contact-photo-band" aria-label="ORIGENNT consulting, people and implementation">
        <article className="contact-photo-card photo-strategy">
          <div className="photo-shade"></div>
          <div className="photo-copy">
            <span>01 / STRATEGY</span>
            <strong>
              Clarity before
              <br />
              the next move.
            </strong>
          </div>
        </article>
        <article className="contact-photo-card photo-people">
          <div className="photo-shade"></div>
          <div className="photo-copy">
            <span>02 / PEOPLE</span>
            <strong>
              Build capability.
              <br />
              Bring teams together.
            </strong>
          </div>
        </article>
        <article className="contact-photo-card photo-execution">
          <div className="photo-shade"></div>
          <div className="photo-copy">
            <span>03 / EXECUTION</span>
            <strong>
              Turn plans into
              <br />
              measurable progress.
            </strong>
          </div>
        </article>
      </div>
    </>
  );
}
