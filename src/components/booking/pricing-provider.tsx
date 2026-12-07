"use client";

import { createContext, use, useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { CURRENCIES, type Currency, type SessionTypeId } from "@/types/booking";
import { currencyFromLocale } from "@/lib/pricing";

const STORAGE_KEY = "nm-currency";
const listeners = new Set<() => void>();

function readCurrency(): Currency {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (CURRENCIES as readonly string[]).includes(stored)) return stored as Currency;
  } catch {
    // Storage blocked (privacy mode) — fall through to the locale guess.
  }
  return currencyFromLocale(navigator.language);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeCurrency(currency: Currency) {
  try {
    window.localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // Not persisted; still update this tab.
  }
  listeners.forEach((l) => l());
}

type PricingContextValue = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  sessionType: SessionTypeId;
  setSessionType: (s: SessionTypeId) => void;
  /** Select a session and bring the booking widget into view. */
  startBooking: (s: SessionTypeId) => void;
};

const PricingContext = createContext<PricingContextValue | null>(null);

/**
 * Shared state for the pricing page: display currency (remembered in
 * localStorage, defaulting from the browser locale) and the session being
 * requested. Server render uses USD; the client snapshot takes over on hydration.
 */
export function PricingProvider({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore(subscribe, readCurrency, () => "USD" as Currency);
  const [sessionType, setSessionType] = useState<SessionTypeId>("assessment");

  const startBooking = useCallback((s: SessionTypeId) => {
    setSessionType(s);
    const target = document.getElementById("booking");
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    // Move focus into the widget for keyboard and screen-reader users.
    window.setTimeout(() => target.querySelector<HTMLElement>("[data-booking-focus]")?.focus({ preventScroll: true }), reduced ? 0 : 600);
  }, []);

  const value = useMemo(
    () => ({ currency, setCurrency: writeCurrency, sessionType, setSessionType, startBooking }),
    [currency, sessionType, startBooking],
  );

  return <PricingContext value={value}>{children}</PricingContext>;
}

export function usePricing() {
  const ctx = use(PricingContext);
  if (!ctx) throw new Error("usePricing must be used inside <PricingProvider>");
  return ctx;
}
