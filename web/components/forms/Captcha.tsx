"use client";

import { useEffect, useRef, useState } from "react";

type HCaptcha = {
  render: (el: Element, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
type CaptchaWindow = Window & { hcaptcha?: HCaptcha; __orxCaptchaReady?: () => void };

/** The free sitekey Web3Forms gives every account (docs.web3forms.com → Spam Protection → hCaptcha). */
const SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const SCRIPT = "https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=__orxCaptchaReady";
const RESET_EVENT = "captcha-reset";

let loading: Promise<HCaptcha> | null = null;

function loadHCaptcha(): Promise<HCaptcha> {
  const w = window as CaptchaWindow;
  if (w.hcaptcha) return Promise.resolve(w.hcaptcha);
  loading ??= new Promise<HCaptcha>((resolve, reject) => {
    w.__orxCaptchaReady = () => (w.hcaptcha ? resolve(w.hcaptcha) : reject(new Error("hCaptcha missing")));
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onerror = () => {
      script.remove();
      loading = null; // allow another try
      reject(new Error("hCaptcha failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** A token works once: call this after every send so a second try gets a fresh one. */
export function resetCaptcha(scope: Element | null) {
  scope?.querySelector("[data-orx-captcha]")?.dispatchEvent(new Event(RESET_EVENT));
}

/** Token of the captcha inside `scope`, and whether the widget could not load at all (blocked script). */
export function readCaptcha(scope: Element | null): { token: string; unavailable: boolean } {
  const box = scope?.querySelector<HTMLElement>("[data-orx-captcha]");
  return {
    token: box?.querySelector<HTMLTextAreaElement>('[name="h-captcha-response"]')?.value ?? "",
    unavailable: box?.dataset.orxCaptcha === "error",
  };
}

/**
 * hCaptcha for Web3Forms, which rejects any submission without a token. Put it inside the <form>, above the submit
 * button: it adds the `h-captcha-response` field and stops the submit until that is filled. The script loads only
 * when the widget is about to be seen, so pages and closed popups do not pay for it.
 */
export default function Captcha({ theme = "light" }: { theme?: "light" | "dark" }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const box = boxRef.current;
    const slot = slotRef.current;
    if (!box || !slot) return;
    let gone = false;
    let started = false;
    let widget: string | null = null;

    const start = async () => {
      if (started) return;
      started = true;
      try {
        const hcaptcha = await loadHCaptcha();
        if (gone) return;
        const mount = document.createElement("div");
        slot.replaceChildren(mount);
        widget = hcaptcha.render(mount, {
          sitekey: SITEKEY,
          theme,
          size: box.clientWidth < 303 ? "compact" : "normal",
          callback: () => setMessage(""),
        });
        setState("ready");
      } catch {
        started = false;
        if (!gone) setState("error");
      }
    };
    const reset = () => {
      if (widget !== null) (window as CaptchaWindow).hcaptcha?.reset(widget);
    };
    const onSubmit = (event: Event) => {
      if (readCaptcha(box.parentElement).token) return;
      event.preventDefault();
      event.stopPropagation();
      if (widget === null) void start();
      setMessage("Please tick the “I am human” box, then send again.");
      box.scrollIntoView({ block: "nearest" });
    };
    // Back from the Web3Forms result page: the page is restored with a used token.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) reset();
    };

    const form = box.closest("form");
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && void start(), {
      rootMargin: "600px 0px",
    });
    observer.observe(box);
    box.addEventListener(RESET_EVENT, reset);
    form?.addEventListener("submit", onSubmit, true);
    form?.addEventListener("reset", reset);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      gone = true;
      observer.disconnect();
      box.removeEventListener(RESET_EVENT, reset);
      form?.removeEventListener("submit", onSubmit, true);
      form?.removeEventListener("reset", reset);
      window.removeEventListener("pageshow", onPageShow);
      if (widget !== null) (window as CaptchaWindow).hcaptcha?.remove(widget);
      slot.replaceChildren();
    };
  }, [theme]);

  const text =
    state === "error"
      ? "The security check could not load. Please turn off any ad blocker and reload, or message us on WhatsApp."
      : message;
  return (
    <div ref={boxRef} data-orx-captcha={state} style={{ margin: "14px 0", minHeight: 78 }}>
      <div ref={slotRef} />
      <div role="alert" style={{ color: "#C91425", fontSize: 13, lineHeight: 1.45, marginTop: text ? 6 : 0 }}>
        {text}
      </div>
    </div>
  );
}
