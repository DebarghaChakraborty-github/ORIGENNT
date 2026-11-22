import ContactForm from "../ContactForm";

// ENQUIRY FORM PANEL
export default function FormPanel({ accessKey }: { accessKey: string }) {
  return (
    <section className="contact-form-panel" aria-labelledby="form-title">
      <div className="contact-eyebrow">Make an enquiry</div>
      <h2
        id="form-title"
        style={{
          fontFamily: "Georgia,'Times New Roman',serif",
          fontWeight: "500",
          fontSize: "clamp(32px,4vw,48px)",
          letterSpacing: "-.04em",
          lineHeight: "1.05",
          margin: "15px 0 12px",
        }}
      >
        How can we help?
      </h2>
      <p className="form-intro">
        Tell us where you are based and what you need. We welcome enquiries from India, the UAE, the wider GCC and other
        international markets.
      </p>
      <ContactForm accessKey={accessKey} />
      <a
        className="contact-booking-inline"
        href="https://calendar.app.google/8yS8SiurKTCUzAN58"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Prefer to schedule a conversation directly?</span>
        <strong>Book a call ↗</strong>
      </a>
    </section>
  );
}
