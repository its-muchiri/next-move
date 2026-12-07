/**
 * Pricing & booking content.
 *
 * ⚠ CONFIRM BEFORE LAUNCH: all prices (USD from the mockups; EUR/GBP are
 * rounded per-currency price points, not live conversions), session lengths,
 * policies and FAQ answers marked `confirm` must be approved by the coach.
 */
import type { CoachingPackage, Currency, SessionType, TimePreference } from "@/types/booking";

export const currencyMeta: Record<Currency, { label: string; symbol: string; locale: string }> = {
  USD: { label: "USD", symbol: "$", locale: "en-US" },
  EUR: { label: "EUR", symbol: "€", locale: "en-IE" },
  GBP: { label: "GBP", symbol: "£", locale: "en-GB" },
};

/** confirm */
export const packages: CoachingPackage[] = [
  {
    id: "diagnostic",
    eyebrow: "Entry assessment",
    name: "Diagnostic session",
    description: "A single in-depth review of your games, with a clear baseline and plan.",
    prices: { USD: 120, EUR: 110, GBP: 95 },
    cadence: "session",
    cadenceLabel: "per session",
    billingNote: "One-time payment",
    features: [
      "60-minute live game diagnostic",
      "Tactical and psychological leak report",
      "Custom PGN file with candidate-move trees",
      "Rating roadmap with milestone targets",
    ],
    cta: "Request a diagnostic",
  },
  {
    id: "monthly",
    eyebrow: "Intensive mentorship",
    name: "Monthly coaching",
    description: "Ongoing 1-on-1 mentorship with weekly contact and performance tracking.",
    prices: { USD: 420, EUR: 390, GBP: 335 },
    cadence: "month",
    cadenceLabel: "per month",
    billingNote: "Billed monthly · cancel anytime",
    features: [
      "Four 60-minute private sessions per month",
      "Opening repertoire and training files",
      "Weekly asynchronous game review",
      "Direct messaging between sessions",
    ],
    cta: "Request monthly coaching",
    featured: true,
  },
  {
    id: "bundle",
    eyebrow: "Flexible package",
    name: "Session bundle",
    description: "A block of sessions to use at your own pace, ideal for tournament preparation.",
    prices: { USD: 980, EUR: 900, GBP: 780 },
    cadence: "bundle",
    cadenceLabel: "10-session pack",
    billingNote: "Valid for 12 months",
    sessions: 10,
    features: [
      "Ten flexible 60-minute sessions",
      "Tournament and opening preparation",
      "Post-tournament game diagnostics",
      "Personal tactical training plan",
    ],
    cta: "Request the bundle",
  },
];

export const singleSessionPackageId = "diagnostic" as const;

export const sessionTypes: SessionType[] = [
  { id: "assessment", label: "Free 30-min assessment", durationMinutes: 30, packageId: null },
  { id: "diagnostic", label: "Diagnostic session", durationMinutes: 60, packageId: "diagnostic" },
  { id: "monthly", label: "Monthly coaching", durationMinutes: 60, packageId: "monthly" },
  { id: "bundle", label: "Session bundle", durationMinutes: 60, packageId: "bundle" },
];

/** Preferred start times, shown in the visitor's own time zone. Preferences, not reserved slots. */
export const timePreferences: TimePreference[] = [
  { value: "09:00", label: "09:00" },
  { value: "10:30", label: "10:30" },
  { value: "13:00", label: "13:00" },
  { value: "14:30", label: "14:30" },
  { value: "16:00", label: "16:00" },
  { value: "17:30", label: "17:30" },
  { value: "19:00", label: "19:00" },
];

/** confirm: coaching days (0 = Sunday). */
export const coachingDays = [1, 2, 3, 4, 5, 6];
/** How far ahead requests can be made. */
export const bookingWindowDays = 28;

export const pricingPage = {
  hero: {
    eyebrow: "Transparent value & admission",
    title: "Pricing & booking",
    description: "Simple packages. No hidden fees. No surprises.",
  },
  packagesNote: "Prices include all training materials. No subscription lock-in.",
  booking: {
    eyebrow: "Book your session",
    title: "Request a session",
    description:
      "Choose a session, a preferred date and time, and tell us about your chess. The coach confirms the final time by email.",
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    /** confirm */
    items: [
      {
        id: "cancellation",
        question: "What is your cancellation and rescheduling policy?",
        answer:
          "Sessions can be rescheduled free of charge with at least 24 hours' notice. Late cancellations and missed sessions count as a used session.",
      },
      {
        id: "membership",
        question: "Do I need a paid Lichess or Chess.com membership?",
        answer:
          "No. A free Lichess account is enough. Sessions use a shared analysis board and video call, so no paid subscription is needed.",
      },
      {
        id: "homework",
        question: "How much independent study is expected?",
        answer:
          "Two to four hours a week works best: calculation drills, thematic endgames and opening revision assigned after each session.",
      },
      {
        id: "length",
        question: "How long is each session?",
        answer: "Coaching sessions last 60 minutes. The free assessment is a 30-minute call.",
      },
      {
        id: "levels",
        question: "Which ages and levels do you accept?",
        answer:
          "Adults and juniors from complete beginners to 2000+ tournament players. Juniors under 16 need a parent or guardian present for the first session.",
      },
      {
        id: "payment",
        question: "Which payment methods and currencies do you accept?",
        answer:
          "Invoices can be issued in US dollars, euros or pounds sterling. Payment details are shared when your session is confirmed. Nothing is charged through this website.",
      },
    ],
  },
  cta: {
    title: "Questions before you book?",
    description: "Tell us about your chess and goals, and we'll recommend the right package.",
  },
};
