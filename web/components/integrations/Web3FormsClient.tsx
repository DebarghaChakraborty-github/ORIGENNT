"use client";

import Script from "next/script";

type HCaptcha = { render: (el: Element, opts: { sitekey: string; theme?: string; size?: string }) => unknown };

/**
 * https://web3forms.com/client/script.js, as the old page loaded it. On first load it sets a sitekey on every
 * [data-captcha="true"] element and loads hCaptcha, which renders into `.h-captcha`. When the visitor comes
 * back through client-side navigation both scripts are already loaded and would not run again, so the empty
 * widgets are rendered explicitly (same default sitekey Web3Forms assigns).
 */
export default function Web3FormsClient() {
  return (
    <Script
      src="https://web3forms.com/client/script.js"
      strategy="afterInteractive"
      onReady={() => {
        const hcaptcha = (window as unknown as { hcaptcha?: HCaptcha }).hcaptcha;
        if (!hcaptcha) return;
        document.querySelectorAll<HTMLElement>('.h-captcha[data-captcha="true"]').forEach((el) => {
          if (el.childElementCount) return;
          hcaptcha.render(el, {
            sitekey: el.dataset.sitekey || "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
            theme: el.dataset.theme,
            size: el.dataset.size,
          });
        });
      }}
    />
  );
}
