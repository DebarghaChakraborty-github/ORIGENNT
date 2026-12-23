import { web3formsKey } from "@/lib/web3forms";
import EnquiryContactForm from "../EnquiryContactForm";

// FORM PANEL — the form itself is a client component
export default function FormPanel() {
  return (
    <section aria-labelledby="form-title" className="contact-form-panel enquiry-form-panel" id="enquiry-form">
      <div className="contact-eyebrow">Tell us what you need</div>
      <h2 id="form-title">Send an enquiry</h2>
      <p className="enquiry-form-intro">
        Fields marked * are required. Share enough detail for us to understand your request; commercial scope can be
        discussed later.
      </p>
      <EnquiryContactForm accessKey={web3formsKey()} />
    </section>
  );
}
