/**
 * Booking domain. No scheduling or payment provider is integrated: the site
 * collects a session *request* (preferences, not reserved slots) and says so.
 * A real integration must confirm bookings server-side before any
 * confirmation UI is shown.
 */
export const CURRENCIES = ["USD", "EUR", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];

export type PriceList = Record<Currency, number>;

export type SessionTypeId = "assessment" | "diagnostic" | "monthly" | "bundle";

export type CoachingPackage = {
  id: Exclude<SessionTypeId, "assessment">;
  eyebrow: string;
  name: string;
  description: string;
  prices: PriceList;
  cadence: "session" | "month" | "bundle";
  /** e.g. "per session", "per month", "10-session pack" */
  cadenceLabel: string;
  billingNote: string;
  features: string[];
  cta: string;
  featured?: boolean;
  /** For bundles: number of sessions, used to compute savings vs single sessions. */
  sessions?: number;
};

export type SessionType = {
  id: SessionTypeId;
  label: string;
  durationMinutes: number;
  /** null = free */
  packageId: CoachingPackage["id"] | null;
};

export type TimePreference = { value: string; label: string };

export type BookingRequestStatus = "idle" | "submitting" | "sent" | "unavailable" | "error";
