import Link from "next/link";
import EnquiryForm from "@/components/forms/EnquiryForm";
import SpamGuard from "@/components/forms/SpamGuard";
import { web3formsKey } from "@/lib/web3forms";
import { routes } from "@/lib/routes";
import { whatsappUrl } from "@/lib/site";

// CONTACT
export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy reveal">
          <div className="section-kicker">Let's talk</div>
          <h2>Ready to structure what's next?</h2>
          <p>
            {" "}
            Tell ORIGENNT what you are working through. The first conversation is about understanding the business
            context, not forcing a preselected service.{" "}
          </p>
          <div className="contact-buttons">
            <a className="primary-button" id="whatsappButton" href={whatsappUrl()} target="_blank" rel="noopener">
              Chat on WhatsApp ↗
            </a>{" "}
            <Link className="ghost-button" href="/enquiry">
              Send an Enquiry →
            </Link>{" "}
            <a className="ghost-button" href={routes.bookMeeting}>
              Book a 1:1 Meeting →
            </a>
          </div>
        </div>
        <EnquiryForm
          className="form-card reveal delay-1"
          id="enquiry.html"
          accessKey={web3formsKey()}
          subject="New ORIGENNT Website Enquiry"
        >
          <h3>Tell us what you're working through.</h3>
          <p>
            Share a few details about your organisation and business challenge. Our team will review your enquiry and
            follow up.
          </p>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Name</label>{" "}
              <input id="name" name="name" type="text" required autoComplete="name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Work email</label>{" "}
              <input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="form-field">
              <label htmlFor="company">Organisation</label>{" "}
              <input id="company" name="company" type="text" autoComplete="organization" />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone / WhatsApp</label>{" "}
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="form-field full">
              <label htmlFor="interest">Primary area</label>{" "}
              <select id="interest" name="interest">
                <option>{"Strategy & Advisory"}</option>
                <option>Organisation Architecture</option>
                <option>Operations Architecture</option>
                <option>Workforce Strategy</option>
                <option>{"Technology & Digital"}</option>
                <option>{"Analytics & Intelligence"}</option>
                <option>Execution Enablement</option>
                <option>Business Transformation</option>
                <option>{"Business Registration & Startup Support"}</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="message">Business challenge</label>{" "}
              <textarea
                id="message"
                name="message"
                required
                placeholder="Briefly describe what you are trying to solve."
              />
            </div>
          </div>
          <SpamGuard />
          <button className="primary-button form-submit" type="submit">
            Send Enquiry →
          </button>
          <div className="form-status" id="formStatus" aria-live="polite"></div>
        </EnquiryForm>
      </div>
    </section>
  );
}
