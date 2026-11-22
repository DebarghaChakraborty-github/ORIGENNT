"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/* Modal state of the old web_digital_v2.html (#enquiryModal, #brochureModal, #successModal → class "open"). */

export type V2Modal = "enquiry" | "brochure" | "success";
type Ctx = {
  open: Record<V2Modal, boolean>;
  setOpen: (name: V2Modal, value: boolean) => void;
  openEnquiry: () => void;
  openBrochure: () => void;
};

const V2Context = createContext<Ctx | null>(null);

export function useV2() {
  const ctx = useContext(V2Context);
  if (!ctx) throw new Error("useV2 outside V2Provider");
  return ctx;
}

export default function V2Provider({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState<Record<V2Modal, boolean>>({ enquiry: false, brochure: false, success: false });
  const value = useMemo<Ctx>(() => {
    const setOpen = (name: V2Modal, v: boolean) => setOpenState((o) => ({ ...o, [name]: v }));
    return {
      open,
      setOpen,
      openEnquiry: () => setOpen("enquiry", true),
      openBrochure: () => setOpen("brochure", true),
    };
  }, [open]);
  return <V2Context.Provider value={value}>{children}</V2Context.Provider>;
}

/** <button> whose old onclick was openEnquiry() / openBrochure(). */
export function Act({
  a,
  className,
  style,
  children,
}: {
  a: "enquiry" | "brochure";
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  const v = useV2();
  return (
    <button className={className} style={style} onClick={a === "enquiry" ? v.openEnquiry : v.openBrochure}>
      {children}
    </button>
  );
}
