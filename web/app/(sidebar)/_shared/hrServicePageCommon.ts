import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * Behaviour shared by hr-analytics, learning-development and change-management (the old pages carried
 * identical copies of this script): INR formatter, "bar fill" reveal, programme carousel, add-on
 * calculator and the Razorpay enquiry/checkout modal. Each helper returns a cleanup function.
 * Old behaviour is kept 1:1 (same ids/classes, same copy); only `new Razorpay(options).open()`
 * became `openLegacyRazorpay(options)` and the hard-coded key moved to env (decision D8).
 */

export const $ = (id: string) => document.getElementById(id) as HTMLElement | null;
export const $input = (id: string) => document.getElementById(id) as HTMLInputElement;

export function fmtINR(n: number) {
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(1) + "Cr";
  if (n >= 100000) return "₹" + (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return "₹" + (n / 1000).toFixed(0) + "K";
  return "₹" + Math.round(n);
}

/** Bar fills: when a section first scrolls into view, add `go` to each `.dc-bar-fill` (staggered), once. */
export function setupBarFills(selector: string, threshold: number, stepMs: number) {
  const timers: number[] = [];
  const obs = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".dc-bar-fill").forEach((f, i) => {
            timers.push(window.setTimeout(() => f.classList.add("go"), i * stepMs));
          });
          obs.unobserve(e.target);
        }
      });
    },
    { threshold },
  );
  document.querySelectorAll(selector).forEach((el) => obs.observe(el));
  return () => {
    obs.disconnect();
    timers.forEach(clearTimeout);
  };
}

/** The 3/2/1-up programme carousel with dots, prev/next and 4s autoplay (paused on hover). */
export function setupCarousel() {
  const track = $("carouselTrack");
  const dotsC = $("carouselDots");
  const prev = $("prevBtn");
  const next = $("nextBtn");
  if (!track || !dotsC || !prev || !next) return () => {};
  const slides = track.querySelectorAll<HTMLElement>(".carousel-slide");
  let cur2 = 0;
  const visC = () => (window.innerWidth > 1024 ? 3 : window.innerWidth > 640 ? 2 : 1);
  const goTo = (idx: number) => {
    cur2 = Math.max(0, Math.min(idx, slides.length - visC()));
    const sw = slides[0].offsetWidth + 3;
    track.style.transform = "translateX(-" + cur2 * sw + "px)";
    document.querySelectorAll(".cc-dot").forEach((d, i) => d.classList.toggle("active", i === cur2));
  };
  const dots: HTMLButtonElement[] = [];
  for (let i = 0; i < slides.length; i++) {
    const d = document.createElement("button");
    d.className = "cc-dot" + (i === 0 ? " active" : "");
    d.addEventListener("click", () => goTo(i));
    dotsC.appendChild(d);
    dots.push(d);
  }
  const onPrev = () => goTo(Math.max(0, cur2 - 1));
  const onNext = () => goTo(Math.min(slides.length - visC(), cur2 + 1));
  prev.addEventListener("click", onPrev);
  next.addEventListener("click", onNext);
  const start = () => window.setInterval(() => goTo((cur2 + 1) % (slides.length - visC() + 1)), 4000);
  let autoC = start();
  const wrap = track.parentElement!;
  const onEnter = () => clearInterval(autoC);
  const onLeave = () => {
    autoC = start();
  };
  wrap.addEventListener("mouseenter", onEnter);
  wrap.addEventListener("mouseleave", onLeave);
  return () => {
    clearInterval(autoC);
    prev.removeEventListener("click", onPrev);
    next.removeEventListener("click", onNext);
    wrap.removeEventListener("mouseenter", onEnter);
    wrap.removeEventListener("mouseleave", onLeave);
    dots.forEach((d) => d.remove());
  };
}

export type RzpConfig = {
  /** #rzpTag text */
  tag: string;
  /** #rzpSub text for paid items */
  paidSub: string;
  /** Add-on calculator: alert when nothing selected, "<prefix>: a, b" name and "<descPrefix>: a, b" description */
  addonEmpty: string;
  addonNamePrefix: string;
  addonDescPrefix: string;
  /** Alert shown after a successful payment */
  successMsg: (email: string) => string;
  /** Extra form field: Razorpay `notes` key, element id, and WhatsApp label */
  extra: { noteKey: string; id: string; waLabel: string };
  /** WhatsApp message heading, e.g. "HR Analytics Enquiry" */
  waHeading: string;
};

/** Add-on calculator + Razorpay modal + delegated click handling for every `data-rzp-*` button. */
export function setupCommerce(cfg: RzpConfig) {
  let addonTotal = 0;
  let rzpCurrent: { name: string; amtPaise: number } = { name: "", amtPaise: 0 };

  const closeRzp = () => {
    $("rzpOverlay")!.classList.remove("open");
    document.body.style.overflow = "";
  };

  const openRzp = (name: string, amtInt: number, desc: string) => {
    rzpCurrent = { name, amtPaise: amtInt * 100 };
    $("rzpTag")!.textContent = cfg.tag;
    $("rzpH")!.textContent = name;
    $("rzpSub")!.textContent = amtInt > 0 ? cfg.paidSub : "Our team will scope and respond within 24 hours.";
    const price = $("rzpPrice")!;
    if (amtInt > 0) {
      const sup = document.createElement("sup");
      sup.textContent = "₹";
      price.replaceChildren(sup, document.createTextNode(amtInt.toLocaleString("en-IN")));
    } else {
      const span = document.createElement("span");
      span.setAttribute("style", "font-size:24px;letter-spacing:-.01em;");
      span.textContent = "Custom";
      price.replaceChildren(span);
    }
    $("rzpPDesc")!.textContent = desc;
    $("rzpBtn")!.textContent = amtInt > 0 ? "Proceed to Payment →" : "Submit Enquiry →";
    $("rzpOverlay")!.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const submit = () => {
    const company = $input("rzpCompany").value.trim();
    const name = $input("rzpName").value.trim();
    const email = $input("rzpEmail").value.trim();
    const phone = $input("rzpPhone").value.trim();
    if (!company || !name || !email || !phone) {
      alert("Please fill in all required fields.");
      return;
    }
    const extra = $input(cfg.extra.id).value;
    if (rzpCurrent.amtPaise > 0) {
      const options = {
        amount: rzpCurrent.amtPaise,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: rzpCurrent.name,
        image: "https://origennt.com/favicon.ico",
        handler: function (response: { razorpay_payment_id: string }) {
          closeRzp();
          alert("✓ Payment successful!\nPayment ID: " + response.razorpay_payment_id + "\n\n" + cfg.successMsg(email));
        },
        prefill: { name, email, contact: phone },
        notes: { company, employees: $input("rzpEmp").value, [cfg.extra.noteKey]: extra, service: rzpCurrent.name },
        theme: { color: "#CC2229" },
        modal: { ondismiss: function () {} },
      };
      openLegacyRazorpay(options);
    } else {
      const msg = encodeURIComponent(
        "Hi ORIGENNT,\n\n" +
          cfg.waHeading +
          ":\nService: " +
          rzpCurrent.name +
          "\nCompany: " +
          company +
          "\nContact: " +
          name +
          "\nEmail: " +
          email +
          "\nPhone: " +
          phone +
          "\nEmployees: " +
          $input("rzpEmp").value +
          "\n" +
          cfg.extra.waLabel +
          ": " +
          extra,
      );
      window.open("https://wa.me/919861168291?text=" + msg, "_blank");
      closeRzp();
    }
  };

  const onClick = (e: MouseEvent) => {
    const t = e.target as Element | null;
    if (!t) return;
    const rzpBtn = t.closest<HTMLElement>("[data-rzp-amt]");
    if (rzpBtn) {
      openRzp(rzpBtn.dataset.rzpName ?? "", +(rzpBtn.dataset.rzpAmt ?? 0), rzpBtn.dataset.rzpDesc ?? "");
      return;
    }
    const addon = t.closest<HTMLElement>(".addon-item");
    if (addon) {
      addon.classList.toggle("selected");
      addonTotal = 0;
      document.querySelectorAll<HTMLElement>(".addon-item.selected").forEach((item) => {
        addonTotal += +item.dataset.price!;
      });
      $("addonTotal")!.textContent = addonTotal.toLocaleString("en-IN");
      return;
    }
    if (t.closest("#addonPayBtn")) {
      if (addonTotal === 0) {
        alert(cfg.addonEmpty);
        return;
      }
      const selected = Array.from(document.querySelectorAll(".addon-item.selected")).map(
        (item) => item.querySelector(".addon-name")!.textContent,
      );
      openRzp(
        cfg.addonNamePrefix + ": " + selected.join(", "),
        addonTotal,
        cfg.addonDescPrefix + ": " + selected.join(", "),
      );
      return;
    }
    if (t.closest("#rzpClose") || t === $("rzpOverlay")) {
      closeRzp();
      return;
    }
    if (t.closest("#rzpBtn")) submit();
  };

  document.addEventListener("click", onClick);
  return () => {
    document.removeEventListener("click", onClick);
    document.body.style.overflow = "";
  };
}
