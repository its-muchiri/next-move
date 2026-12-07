# Implementation Plan

## Phase 0: Foundation ✅ (2026-12-07)

- [x] Audit the static prototype and its mockups; move it to `prototype/`
- [x] Next.js 16 + TypeScript strict + Tailwind v4 + ESLint
- [x] Design tokens: colour, semantic surfaces, type scale, radius, shadow, easing, layout
- [x] Fonts: Newsreader / Geist / Geist Mono through `next/font`
- [x] Motion system (`src/animations/*`) and animation components
- [x] Route-transition architecture (six identities, anchored header, reduced motion)
- [x] Global layout: sticky header, desktop and mobile nav, footer with newsletter, skip link
- [x] Component library: Button, Badge, Card, SectionHeading, StatCounter, TestimonialCard, CTASection, Accordion, Tabs, NewsletterForm
- [x] Homepage: hero with animated board, ticker, difference, tiers, method (scroll scrub), proof, CTA
- [x] Inner-page shells (hero, planned sections, CTA) so every route works
- [x] Validation: tsc, lint and build pass; real-browser checks for hero, navigation, mobile menu and the form

## Phase 1: Programs page ✅ (2026-12-07)
- [x] Progression path: four milestones on a rank line that draws on scroll; each node links to its tier
- [x] Sticky tier navigator (IntersectionObserver plus a `layoutId` pill), limited to the tier sections
- [x] Tier deep-dives with anchors `#starter`, `#foundation`, `#improver`, `#competitive` (homepage cards deep-link here)
- [x] "Choose your format": three cards, as in the mockup. Tabs were considered but cards compare formats side by side better.
- [x] Single content source: `src/data/programs.ts`. Homepage tier cards now derive from it.
- [ ] Confirm the offering details flagged in `src/data/programs.ts` (coach titles, modules, sparring, admission rules)

## Phase 2: About page ✅ (2026-12-07)
- [x] Founder story with portrait (ImageReveal plus GSAP drift), biography and credential grid
- [x] Philosophy cards (animated cross-out), "Who I work with", pull quote, CTA
- [ ] **Replace the sample profile**: real name, title, rating, biography, statistics and photo in `src/data/about.ts`, then set `coach.verified = true`

## Phase 3: Pricing and booking ✅ (2026-12-07)
- [x] Package cards with a USD/EUR/GBP toggle (remembered, locale default)
- [x] `#booking` request flow: session, date, preferred time, details. Honest "not connected" result.
- [x] FAQ (Accordion)
- [ ] Confirm prices, session lengths, policies and FAQ answers (`src/data/pricing.ts`)
- [ ] **Connect a booking path.** Either:
  - (a) email delivery of requests (Resend/Postmark, server-only key) inside `requestBooking`, or
  - (b) replace the request flow with a scheduling tool (Cal.com is free and embeddable) that confirms real availability.
- [ ] Payments stay off-site (invoices) until a provider is chosen

## Phase 4: Resources ✅ (2026-12-07)
- [x] Puzzle of the Week: interactive board (`react-chessboard` + `chess.js`). Supports drag, click and typed SAN moves, hint, reveal and reset.
- [x] Lead-magnet card and Digest sign-up through one `EmailCaptureForm` (honest `unavailable` until a provider is connected)
- [x] Video and article previews, with an animated topic filter for articles
- [ ] Write and publish the PDF, videos and articles. Set `status: "published"` and an `href` in `src/data/resources.ts`.
- [ ] Connect an email provider in `src/lib/actions/newsletter.ts` (one change serves both lists)
- [ ] Rotate the weekly puzzle: add it to `src/data/puzzles.ts` and verify that its solution is the unique mating line with chess.js before publishing

## Phase 5: Contact ✅ (2026-12-07)
- [x] Contact form (RHF + Zod + server action, honest result), channels card, organisations section, discovery CTA
- [ ] Connect email delivery (`src/lib/actions/contact.ts`)

## Phase 6: Launch hardening ✅ code (2026-12-07). Remaining items need owner input.
- [x] Legal pages (drafts), sitemap, robots, OG image, JSON-LD, error boundary, security headers
- [ ] Owner assets and confirmations: see **docs/LAUNCH.md**

