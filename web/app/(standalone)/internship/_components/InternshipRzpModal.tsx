"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * The old page's Razorpay enrolment modal (#rzpModal) with openRzp()/closeRzp()/#rzpPayBtn. The enrol buttons
 * carry data-rzp='[plan, title, displayAmt, amtRupees, desc]' (the arguments of the old onclick="openRzp(...)");
 * one delegated document click listener opens the modal for them. Escape closes it (old keydown listener).
 */

type Plan = { plan: string; title: string; displayAmt: string; amtPaise: number };

export default function InternshipRzpModal() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Basic Internship");
  const [amount, setAmount] = useState("1,499");
  const [desc, setDesc] = useState("Pay in full — seat confirmed immediately.");
  const [plan, setPlan] = useState("basic");
  const planRef = useRef<Plan>({ plan: "", title: "", displayAmt: "", amtPaise: 0 });
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const domainRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-rzp]");
      if (!el) return;
      const [p, t, displayAmt, amtPaise, d] = JSON.parse(el.getAttribute("data-rzp") ?? "[]") as [
        string,
        string,
        string,
        string,
        string,
      ];
      planRef.current = { plan: p, title: t, displayAmt, amtPaise: parseInt(amtPaise) * 100 };
      setTitle(t);
      setAmount(displayAmt.replace("₹", ""));
      setDesc(d);
      setPlan(p);
      setOpen(true);
      document.body.style.overflow = "hidden";
      window.setTimeout(() => nameRef.current?.focus(), 100);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [close]);

  const pay = () => {
    const name = nameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const phone = phoneRef.current?.value.trim() ?? "";
    const domain = domainRef.current?.value.trim() ?? "";
    if (!name || !email || !phone) {
      alert("Please fill in your Name, Email and Mobile Number to continue.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!/^\d{10}$/.test(phone.replace(/\s/g, ""))) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    const cur = planRef.current;
    const rzp = openLegacyRazorpay({
      amount: cur.amtPaise,
      currency: "INR",
      name: "ORIGENNT Private Limited",
      description: cur.title,
      image: "",
      handler: (response: { razorpay_payment_id: string }) => {
        close();
        alert(
          "✅ Payment successful!\n\nPayment ID: " +
            response.razorpay_payment_id +
            "\n\nWelcome to ORIGENNT. Check your email for onboarding details within 24 hours.",
        );
      },
      prefill: { name, email, contact: phone.replace(/\s/g, "") },
      notes: { plan: cur.plan, domain, program_title: cur.title },
      theme: { color: "#CC2229" },
      modal: {
        ondismiss: () => {
          console.log("Payment dismissed");
        },
      },
    });
    rzp?.on("payment.failed", (response: unknown) => {
      const r = response as { error: { description: string } };
      alert(
        "Payment failed. Reason: " + r.error.description + "\nPlease try again or contact internships@origennt.com",
      );
    });
  };

  return (
    <div
      className={open ? "rzp-modal open" : "rzp-modal"}
      id="rzpModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rzpTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="rzp-box">
        <button className="rzp-close" id="rzpClose" aria-label="Close" onClick={close}>
          ×
        </button>
        <div
          className={"dd-plan-label " + (plan === "basic" ? "basic" : plan === "adv" ? "adv" : "lt")}
          id="rzpPlanLabel"
        >
          {plan === "basic" ? "Basic Program" : plan === "adv" ? "Advanced Program" : "Long-Term Program"}
        </div>
        <h3 id="rzpTitle">{title}</h3>
        <div className="rzp-sub" id="rzpSub">
          Complete your details to proceed
        </div>
        <div className="rzp-amount" id="rzpAmount">
          <sup>₹</sup>
          {amount}
        </div>
        <div className="rzp-desc" id="rzpDesc">
          {desc}
        </div>
        <div className="rzp-fields">
          <input
            className="rzp-input"
            id="rzpName"
            type="text"
            placeholder="Full Name *"
            autoComplete="name"
            required
            ref={nameRef}
          />
          <input
            className="rzp-input"
            id="rzpEmail"
            type="email"
            placeholder="Email Address *"
            autoComplete="email"
            required
            ref={emailRef}
          />
          <input
            className="rzp-input"
            id="rzpPhone"
            type="tel"
            placeholder="Mobile Number *"
            autoComplete="tel"
            required
            ref={phoneRef}
          />
          <input
            className="rzp-input"
            id="rzpDomain"
            type="text"
            placeholder="Preferred Domain (optional)"
            ref={domainRef}
          />
          <input className="rzp-input" id="rzpCollege" type="text" placeholder="College / University (optional)" />
        </div>
        <button className="rzp-pay-btn" id="rzpPayBtn" onClick={pay}>
          Proceed to Payment
        </button>
        <div className="rzp-secure">🔒 Secured by Razorpay · 256-bit SSL Encryption</div>
      </div>
    </div>
  );
}
