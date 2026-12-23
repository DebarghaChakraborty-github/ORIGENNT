"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

/*
 * Page state of the old web_digital.html inline script (service selection, lead-capture gate, enquiry /
 * payment / success / map-lead / brochure modals). The old script kept this in globals
 * (selectedServices, leadCaptured, window._leadCb, window._payAdv …) and wrote it into the DOM; here the
 * same values live in refs (read synchronously, like the globals) and React state (what is rendered).
 */

export type Selected = { name: string; price: number; priceStr: string };

export function parsePrice(str: string) {
  const m = str.replace(/,/g, "").match(/\d+/);
  return m ? +m[0] : 0;
}
export function fmtINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

type EnquiryFields = { subject: string; services: string; total: string; list: string[]; showBox: boolean | null };
type PayInfo = { rows: { name: string; price: string }[]; gst: number; grand: number; adv: number };
type MapLead = { flag: string; title: string; location: string; subject: string };

type Ctx = {
  selected: Record<string, Selected>;
  /** cards showing the "selected" look (the old script never cleared it on tab switch) */
  marked: Record<string, boolean>;
  tab: string;
  switchTab: (name: string) => void;
  toggleService: (name: string, priceStr: string, id: string, card: boolean) => void;
  openEnquiry: () => void;
  closeEnquiry: () => void;
  openPayment: () => void;
  closePayment: () => void;
  showSuccess: (pid?: string) => void;
  openMapLead: (location: string, flag?: string) => void;
  openBrochure: () => void;
  open: Record<ModalName, boolean>;
  setOpen: (name: ModalName, value: boolean) => void;
  enquiry: EnquiryFields;
  pay: PayInfo | null;
  payRef: { current: { adv: number; total: number } };
  selectedRef: { current: Record<string, Selected> };
  successRef: string;
  mapLead: MapLead;
  leadCaptured: () => void;
};

export type ModalName = "enquiry" | "pay" | "success" | "lead" | "mapLead" | "brochure";

const DigitalContext = createContext<Ctx | null>(null);

export function useDigital() {
  const ctx = useContext(DigitalContext);
  if (!ctx) throw new Error("useDigital outside DigitalProvider");
  return ctx;
}

export default function DigitalProvider({ children }: { children: ReactNode }) {
  const selectedRef = useRef<Record<string, Selected>>({});
  const [selected, setSelected] = useState<Record<string, Selected>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState("websites");
  const [open, setOpenState] = useState<Record<ModalName, boolean>>({
    enquiry: false,
    pay: false,
    success: false,
    lead: false,
    mapLead: false,
    brochure: false,
  });
  const [enquiry, setEnquiry] = useState<EnquiryFields>({
    subject: "Web Services Enquiry — ORIGENNT",
    services: "",
    total: "",
    list: [],
    showBox: null,
  });
  const [pay, setPay] = useState<PayInfo | null>(null);
  const payRef = useRef({ adv: 0, total: 0 });
  const [successRef, setSuccessRef] = useState("ORG-0000");
  const [mapLead, setMapLead] = useState<MapLead>({
    flag: "📍",
    title: "Start a project from your location",
    location: "",
    subject: "🌍 Map Lead — ORIGENNT Web Services",
  });
  const leadCapturedRef = useRef(false);
  const leadCb = useRef<(() => void) | null>(null);

  const setOpen = useCallback((name: ModalName, value: boolean) => setOpenState((o) => ({ ...o, [name]: value })), []);
  const commit = useCallback(() => setSelected({ ...selectedRef.current }), []);

  const captureLeadThenProceed = useCallback(
    (cb: () => void) => {
      if (leadCapturedRef.current) {
        cb();
        return;
      }
      leadCb.current = cb;
      setOpen("lead", true);
    },
    [setOpen],
  );

  const toggleService = useCallback(
    (name: string, priceStr: string, id: string, card: boolean) => {
      captureLeadThenProceed(() => {
        const sel = selectedRef.current;
        if (sel[id]) {
          delete sel[id];
          if (card) setMarked((m) => ({ ...m, [id]: false }));
        } else {
          sel[id] = { name, price: parsePrice(priceStr), priceStr };
          if (card) setMarked((m) => ({ ...m, [id]: true }));
        }
        commit();
      });
    },
    [captureLeadThenProceed, commit],
  );

  const leadCaptured = useCallback(() => {
    leadCapturedRef.current = true;
    setOpen("lead", false);
    const cb = leadCb.current;
    if (typeof cb === "function") {
      cb();
      leadCb.current = null;
    }
  }, [setOpen]);

  const switchTab = useCallback(
    (name: string) => {
      setTab(name);
      selectedRef.current = {};
      commit();
    },
    [commit],
  );

  const openEnquiry = useCallback(() => {
    const sel = selectedRef.current;
    const keys = Object.keys(sel);
    if (keys.length > 0) {
      let total = 0;
      const list: string[] = [];
      const names: string[] = [];
      keys.forEach((k) => {
        const s = sel[k]!;
        total += s.price;
        list.push(`${s.name} — ${s.priceStr}`);
        names.push(s.name);
      });
      setEnquiry({
        list,
        showBox: true,
        services: names.join(", "),
        total: fmtINR(total) + " + GST",
        subject: "Web Enquiry: " + names.join(", "),
      });
    } else {
      setEnquiry((e) => ({ ...e, showBox: false }));
    }
    setOpen("enquiry", true);
  }, [setOpen]);

  const openPayment = useCallback(() => {
    const sel = selectedRef.current;
    const keys = Object.keys(sel);
    if (!keys.length) {
      openEnquiry();
      return;
    }
    let total = 0;
    const rows = keys.map((k) => {
      const s = sel[k]!;
      total += s.price;
      return { name: s.name, price: s.priceStr };
    });
    const gst = Math.round(total * 0.18);
    const grand = total + gst;
    const adv = Math.round(grand * 0.5);
    setPay({ rows, gst, grand, adv });
    setOpen("pay", true);
    payRef.current = { adv, total: grand };
  }, [openEnquiry, setOpen]);

  const showSuccess = useCallback(
    (pid?: string) => {
      const ref = "ORG-" + Date.now().toString().slice(-6);
      setSuccessRef(ref + (pid ? " · Pay: " + pid : ""));
      setOpen("success", true);
    },
    [setOpen],
  );

  const openMapLead = useCallback(
    (location: string, flag = "📍") => {
      setMapLead({
        flag,
        title: "Start a project from " + location,
        location,
        subject: "🌍 Map Lead — " + location + " — ORIGENNT Web Services",
      });
      setOpen("mapLead", true);
    },
    [setOpen],
  );

  const value = useMemo<Ctx>(
    () => ({
      selected,
      marked,
      tab,
      switchTab,
      toggleService,
      openEnquiry,
      closeEnquiry: () => setOpen("enquiry", false),
      openPayment,
      closePayment: () => setOpen("pay", false),
      showSuccess,
      openMapLead,
      openBrochure: () => setOpen("brochure", true),
      open,
      setOpen,
      enquiry,
      pay,
      payRef,
      selectedRef,
      successRef,
      mapLead,
      leadCaptured,
    }),
    [
      selected,
      marked,
      tab,
      switchTab,
      toggleService,
      openEnquiry,
      openPayment,
      showSuccess,
      openMapLead,
      open,
      setOpen,
      enquiry,
      pay,
      successRef,
      mapLead,
      leadCaptured,
    ],
  );

  return <DigitalContext.Provider value={value}>{children}</DigitalContext.Provider>;
}
