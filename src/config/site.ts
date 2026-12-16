import { routes } from "./routes";

export const siteConfig = {
  name: "Next Move",
  legalName: "Next Move Chess Academy",
  tagline: "Calculated Strategy • Absolute Discipline",
  description:
    "Premium 1-on-1 chess coaching. Structured calculation training, positional mastery and personalised game analysis with an accredited trainer.",
  /** Server-side only (metadata, sitemap, robots). Falls back to Vercel's production domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  /** Primary conversion. Booking lives on the pricing page until /book exists. */
  primaryCta: { label: "Book a Free Assessment", href: `${routes.pricing.href}#booking` },
  /**
   * Social profiles. `href: null` = not set up yet → the link is not rendered.
   * Replace with real profile URLs before launch.
   */
  social: [
    { label: "YouTube", href: null },
    { label: "Lichess", href: null },
    { label: "Chess.com", href: null },
  ] as { label: string; href: string | null }[],
  contactEmail: "kirimig16@gmail.com" as string | null,
  /** Kenyan mobile, international format. */
  contactPhone: { display: "+254 799 549 529", href: "tel:+254799549529" } as { display: string; href: string } | null,
  /** WhatsApp number for wa.me links: digits only, international format, no "+". */
  whatsappNumber: "254799549529",
};

export const footerNavigation = {
  explore: [
    { label: "Coaching Programs", href: routes.programs.href },
    { label: "About the Coach", href: routes.about.href },
    { label: "Pricing & Booking", href: routes.pricing.href },
    { label: "Free Resources", href: routes.resources.href },
    { label: "Contact", href: routes.contact.href },
  ],
  /** Drafts until reviewed: see `legalReviewed` in src/data/legal.ts. */
  legal: [
    { label: routes.terms.label, href: routes.terms.href },
    { label: routes.privacy.label, href: routes.privacy.href },
    { label: routes.fairPlay.label, href: routes.fairPlay.href },
  ] as { label: string; href: string | null }[],
};
