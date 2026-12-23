import Image from "next/image";
import Link from "next/link";
import { homeSection, routes } from "@/lib/routes";
import { site, whatsappUrl } from "@/lib/site";
import s from "./SiteFooter.module.css";

/** Footer from the old index.html (brand, three link columns, legal line). */
export default function SiteFooter() {
  return (
    <footer className={`footer ${s.siteFooter}`}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href={homeSection("top")} style={{ color: "white", minWidth: "auto" }}>
              <Image
                className="brand-logo"
                src="/origennt-logo.png"
                alt="ORIGENNT — Where Talent Meets Strategy"
                width={1856}
                height={433}
                sizes="220px"
              />
            </a>
            <p>
              {" "}
              Management Consulting and Strategy Firm focused on structured business enablement, Business Structure,
              Workforce Systems and Execution Models.{" "}
            </p>
            <div className="socials">
              <a href={site.socials.linkedin} data-social="linkedin" aria-label="LinkedIn">
                in
              </a>{" "}
              <a href={site.socials.instagram} data-social="instagram" aria-label="Instagram">
                ig
              </a>{" "}
              <a href={whatsappUrl()} data-social="whatsapp" aria-label="WhatsApp">
                wa
              </a>
            </div>
          </div>
          <div>
            <h4>What We Do</h4>
            <a href={homeSection("services")}>Strategy</a>{" "}
            <a href={homeSection("business-services")}>Business Services</a>{" "}
            <a href={homeSection("business-services")}>{"Startup & Registration"}</a>{" "}
            <a href={homeSection("services")}>Organisation</a> <a href={homeSection("services")}>Operations</a>{" "}
            <a href={homeSection("services")}>Workforce</a> <a href={homeSection("services")}>Technology</a>{" "}
            <a href={homeSection("services")}>Execution</a>
          </div>
          <div>
            <h4>Explore</h4>
            <a href={homeSection("about")}>Who We Are</a> <a href={homeSection("approach")}>Our Approach</a>{" "}
            <a href={homeSection("dashboard")}>Business Intelligence</a>{" "}
            <a href={homeSection("industries")}>Industries</a> <a href={homeSection("insights")}>Insights</a>{" "}
            <Link href={routes.careers}>Careers</Link>
          </div>
          <div>
            <h4>Connect</h4>
            <Link href={routes.contactUs}>Contact</Link> <a href={homeSection("contact")}>WhatsApp</a>{" "}
            <a href={homeSection("contact")}>Send an Enquiry</a>{" "}
            <Link href={routes.partnerProgram}>Become a Partner</Link>{" "}
            <span style={{ display: "block", paddingTop: "8px", color: "rgba(255,255,255,.42)", fontSize: "10px" }}>
              Bhubaneswar, India
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ORIGENNT Private Limited. All rights reserved.</span>{" "}
          <span>Management Consulting · Structured Business Enablement</span>
        </div>
      </div>
    </footer>
  );
}
