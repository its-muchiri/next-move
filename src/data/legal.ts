/**
 * Legal page drafts.
 *
 * DRAFT: these describe how the site actually behaves today and the policies
 * stated in src/data/pricing.ts. They are not legal advice. Have them reviewed
 * (and adapted to your jurisdiction and business entity), then set
 * `legalReviewed = true` to remove the visible "Draft" notice.
 *
 * Update the privacy policy whenever an integration is connected (email
 * provider, booking tool, analytics, payments).
 */
export const legalReviewed = false;
/** Shown as "Last updated". Change on every revision. */
export const legalUpdated = "2026-12-07";

export type LegalSection = { id: string; title: string; body: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "This policy explains what information this website handles and why. We keep it short because we collect very little.",
  sections: [
    {
      id: "what-we-collect",
      title: "What we collect today",
      body: [
        "The contact form, session request form and email sign-up forms are not connected to any service yet. Their contents are checked for errors on our server and then discarded: nothing is stored, emailed or shared.",
        "We do not use analytics, advertising trackers or third-party cookies.",
      ],
    },
    {
      id: "on-your-device",
      title: "Stored on your device",
      body: [
        "If you choose a currency on the pricing page, your choice (USD, EUR or GBP) is saved in your browser's local storage so the page remembers it. It never leaves your device. You can clear it from your browser settings at any time.",
      ],
    },
    {
      id: "hosting",
      title: "Hosting",
      body: [
        "Like any website, our hosting provider may process standard technical data (such as IP address, browser type and the pages requested) to deliver the site and keep it secure.",
      ],
    },
    {
      id: "when-this-changes",
      title: "When this changes",
      body: [
        "When the forms are connected (for example, to send your message to the coach), we will use your name, email and message only to reply to you and to arrange coaching. We will never sell your data or add you to a mailing list you did not ask for. This policy will be updated before any such change goes live.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "You can ask what information we hold about you, ask for it to be corrected or deleted, or withdraw consent, using the contact page.",
      ],
    },
  ],
};

export const termsOfCoaching: LegalDoc = {
  title: "Terms of Coaching",
  intro: "The practical terms that apply to coaching sessions and packages.",
  sections: [
    {
      id: "booking",
      title: "Requesting and confirming sessions",
      body: [
        "Times chosen on this website are preferences. A session is only booked once the coach confirms a time with you directly.",
      ],
    },
    {
      id: "payment",
      title: "Payment",
      body: [
        "No payment is taken on this website. Packages are invoiced after a session or package is agreed. Prices are shown in USD, EUR and GBP; you pay in the currency agreed on your invoice.",
      ],
    },
    {
      id: "rescheduling",
      title: "Rescheduling and cancellations",
      body: [
        "Sessions can be rescheduled free of charge with at least 24 hours' notice. Late cancellations and missed sessions count as a used session.",
        "Monthly coaching can be cancelled at any time and stops at the end of the current paid month.",
      ],
    },
    {
      id: "bundles",
      title: "Session bundles",
      body: ["Bundle sessions can be used at your own pace and remain valid for 12 months from purchase."],
    },
    {
      id: "minors",
      title: "Students under 18",
      body: ["A parent or guardian must agree to coaching for students under 18 and is welcome to attend sessions."],
    },
    {
      id: "materials",
      title: "Training materials",
      body: [
        "Training files, PGNs and reports prepared for you are for your personal study. Please don't redistribute them without permission.",
      ],
    },
  ],
};

export const fairPlayPolicy: LegalDoc = {
  title: "Fair Play Policy",
  intro: "Improvement only counts when it's real. These principles apply to every student and session.",
  sections: [
    {
      id: "engines",
      title: "No outside assistance in games",
      body: [
        "Engines, databases and coaching are for preparation and post-game analysis only. We will never help with a game in progress, rated or unrated.",
      ],
    },
    {
      id: "platforms",
      title: "Respecting platform and federation rules",
      body: [
        "Students are expected to follow the fair-play rules of FIDE, their national federation and the platforms they play on, such as Lichess and Chess.com.",
      ],
    },
    {
      id: "consequences",
      title: "If fair play is broken",
      body: [
        "Coaching may be ended if a student uses outside assistance during games. Any unused, prepaid sessions will be refunded.",
      ],
    },
    {
      id: "sportsmanship",
      title: "Sportsmanship",
      body: ["Respect for opponents, arbiters and fellow students is part of the training."],
    },
  ],
};
