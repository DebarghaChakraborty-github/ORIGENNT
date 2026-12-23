"use client";

import { useEffect } from "react";

/** Old growth_v2.html second inline script: #gcxTabs .gcx-tab switches the matching #gcxPanels .gcx-panel (class "on"). */
export default function GcxTabs() {
  useEffect(() => {
    const tabs = document.querySelectorAll<HTMLElement>("#gcxTabs .gcx-tab");
    const panels = document.querySelectorAll("#gcxPanels .gcx-panel");
    const cleanups: Array<() => void> = [];
    tabs.forEach((tab) => {
      const onClick = () => {
        const idx = tab.getAttribute("data-panel");
        tabs.forEach((t) => t.classList.remove("on"));
        panels.forEach((p) => p.classList.remove("on"));
        tab.classList.add("on");
        document.querySelector(`#gcxPanels .gcx-panel[data-panel="${idx}"]`)?.classList.add("on");
      };
      tab.addEventListener("click", onClick);
      cleanups.push(() => tab.removeEventListener("click", onClick));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return null;
}
