"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { Interest } from "@/lib/validation/contact";

type ContactContextValue = {
  interest: Interest | null;
  /** Preselect an interest, scroll to the form and focus its first field. */
  startInquiry: (interest: Interest) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [interest, setInterest] = useState<Interest | null>(null);
  const startInquiry = useCallback((next: Interest) => {
    setInterest(next);
    const form = document.getElementById("message");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => form?.querySelector<HTMLElement>("input, select, textarea")?.focus({ preventScroll: true }), reduce ? 0 : 600);
  }, []);
  return <ContactContext.Provider value={{ interest, startInquiry }}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside <ContactProvider>");
  return ctx;
}
