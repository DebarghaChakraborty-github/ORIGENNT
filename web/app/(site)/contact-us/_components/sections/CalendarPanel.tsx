// BOOKING CALENDAR
export default function CalendarPanel() {
  return (
    <>
      <section className="contact-calendar-panel" aria-labelledby="contact-calendar-title">
        <div className="contact-calendar-heading">
          <div>
            <div className="contact-eyebrow">UAE · GCC · INTERNATIONAL</div>
            <h2 id="contact-calendar-title">Book your call with us.</h2>
            <p>
              Based in India. Ready to discuss your business context across borders. Choose a convenient appointment
              online; please confirm the displayed time zone before booking.
            </p>
          </div>
          <a href="https://calendar.app.google/8yS8SiurKTCUzAN58" target="_blank" rel="noopener noreferrer">
            Open calendar ↗
          </a>
        </div>
        <div className="contact-calendar-frame-wrap">
          <iframe
            title="ORIGENNT call booking calendar"
            src="https://calendar.app.google/8yS8SiurKTCUzAN58"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="fullscreen"
          ></iframe>
          <div className="contact-calendar-fallback">
            If the calendar is not displayed in this browser,{" "}
            <a href="https://calendar.app.google/8yS8SiurKTCUzAN58" target="_blank" rel="noopener noreferrer">
              open the booking calendar in a new tab ↗
            </a>
            . Confirm the appointment time shown by Google Calendar before booking.
          </div>
        </div>
      </section>
    </>
  );
}
