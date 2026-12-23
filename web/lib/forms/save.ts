/**
 * Browser helper: send a copy of a form submission to /api/forms, which stores it in Supabase.
 * Fire-and-forget — it never blocks or changes what the form already does (Web3Forms email,
 * WhatsApp, etc.), and failures are ignored.
 */
const SKIP = new Set(["access_key", "botcheck", "redirect", "from_name", "subject_prefix", "h-captcha-response", "g-recaptcha-response"]);

export function saveSubmission(form: string, input: FormData | HTMLFormElement | Record<string, unknown>): void {
  try {
    const data: Record<string, unknown> = {};
    const fd = typeof HTMLFormElement !== "undefined" && input instanceof HTMLFormElement ? new FormData(input) : input;
    if (fd instanceof FormData) {
      if (String(fd.get("botcheck") ?? "")) return; // honeypot ticked: a bot
      fd.forEach((value, key) => {
        if (SKIP.has(key)) return;
        const v = typeof value === "string" ? value : value.name ? `[file] ${value.name}` : "";
        if (!v) return;
        data[key] = key in data ? [data[key], v].flat() : v;
      });
    } else {
      for (const [key, value] of Object.entries(fd)) if (!SKIP.has(key) && value != null && value !== "") data[key] = value;
    }
    void fetch("/api/forms", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, page: location.pathname, data }),
    }).catch(() => {});
  } catch {
    /* never break the form */
  }
}
