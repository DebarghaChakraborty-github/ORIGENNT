"use client";

/**
 * The two enquiry buttons of campus.html (old inline onclick="submitCollegeEnquiry()" / "submitCompanyEnquiry()").
 * Same behaviour: read the (uncontrolled, server-rendered) inputs by id, alert if a required one is empty,
 * otherwise open a WhatsApp message in a new tab.
 */
const WA = "https://wa.me/919861168291";
const val = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value;

function submitCollegeEnquiry() {
  const name = val("c-name").trim();
  const email = val("c-email").trim();
  const phone = val("c-phone").trim();
  const college = val("c-college").trim();
  if (!name || !email || !phone || !college) {
    alert("Please fill in all required fields.");
    return;
  }
  const msg = encodeURIComponent(
    `Hi ORIGENNT,\n\nCollege Partnership Enquiry:\n\nCollege: ${college}\nContact: ${name}\nEmail: ${email}\nPhone: ${phone}\nStudents: ${val("c-students")}\nPlan: ${val("c-plan") || "Not selected"}`,
  );
  window.open(`${WA}?text=${msg}`, "_blank");
}

function submitCompanyEnquiry() {
  const name = val("e-name").trim();
  const email = val("e-email").trim();
  const phone = val("e-phone").trim();
  const type = val("e-type");
  if (!name || !email || !phone || !type) {
    alert("Please fill in all required fields.");
    return;
  }
  const msg = encodeURIComponent(
    `Hi ORIGENNT,\n\nCampus Recruitment Enquiry:\n\nName: ${name}\nType: ${type}\nEmail: ${email}\nPhone: ${phone}\nDomain: ${val("e-domain")}\nMessage: ${val("e-note")}`,
  );
  window.open(`${WA}?text=${msg}`, "_blank");
}

export function CollegeEnquiryButton() {
  return (
    <button className="eq-btn dark-btn" onClick={submitCollegeEnquiry}>
      Send Partnership Enquiry →
    </button>
  );
}

export function CompanyEnquiryButton() {
  return (
    <button className="eq-btn light-btn" onClick={submitCompanyEnquiry}>
      Submit Enquiry →
    </button>
  );
}
