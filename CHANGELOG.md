# Changelog

## [0.9.0] — 2026-12-16 — Coach George Kirimi

### Changed
- The About page now profiles **George Kirimi**, Chess Kenya accredited trainer (Level 2), using his real portrait. The "Sample profile" marker is gone (`coach.verified = true`).
  - The credentials strip shows his Level 2 accreditation, a licence valid for 2026–27, and FIDE registration (ID 10891820) linked to his public FIDE profile.
  - The biography states only facts from his licence. The pull quote is credited to "The Next Move philosophy", not to George.
- Unverifiable claims are removed site-wide: "Grandmaster mentorship", "titled coaches", "IM & GM coaches", "Former national champions" and "FIDE syllabus mapped".
- "The Grandmaster Digest" is renamed **"The Next Move Digest"**.
- The Programs tier buttons open a WhatsApp chat with George (`siteConfig.whatsappNumber`) with a message prefilled for each tier. Screen readers announce "opens WhatsApp in a new tab".

### Added
- The Contact page shows George's email and phone number (`siteConfig.contactEmail`, `contactPhone`).

### Removed
- `public/portraits/coach-sample.png` (the AI-generated sample portrait).

## [0.8.0] — 2026-12-07 — Real games on the homepage

### Changed
- The homepage hero board now **replays the finishes of five real games**: the Immortal Game (1851), the Evergreen Game (1852), the Opera Game (1858), Réti–Tartakower (1910) and Lasker–Thomas (1912).
  - It auto-advances, holds on the mate, then moves to the next game.
  - Previous, next and pause controls are provided. It pauses when off-screen or when the tab is hidden.
  - Reduced motion shows the final position with no autoplay.
- Pieces now use react-chessboard's classic set (MIT), matching the Resources puzzle. Chess.com's piece sets are proprietary and were not used.
- The evaluation bar is replaced by a **material balance** bar computed from each position. No engine figures are shown.

### Added
- `npm run verify:chess` (`scripts/verify-chess-data.mjs`): replays every game and the weekly puzzle with chess.js. It fails on any illegal move, or if a game or puzzle doesn't end in checkmate.
- `usePrefersReducedMotion`: a hydration-safe reduced-motion hook. It fixes a React #418 hydration mismatch when reduced motion is on.

### Removed
- `ChessboardDecoration`, the fixed Najdorf position and the illustrative evaluation figures.

## [0.7.1] — 2026-12-07

### Fixed
- **Homepage hero position was illegal.** White's c2 pawn was missing, which left the c3 knight pinned to the king on c1 by Qc7/Rc8, so the featured move Nd5 was impossible. White's c2 and h4 pawns are restored (Najdorf English Attack, move 16). chess.js confirms the position is legal and Nd5 is playable. The caption now reads move 16.
- The hero label now says "Candidate" instead of "Best", and the evaluation figures are marked as illustrative, because no engine analysis has been run.

## [0.7.0] — 2026-12-07 — Launch hardening

### Added
- Legal pages `/terms`, `/privacy` and `/fair-play`. They are accurate drafts of how the site behaves today, with a visible "Draft" notice until `legalReviewed` is true. Footer legal links are now live.
- `sitemap.xml`, `robots.txt`, a generated Open Graph image and Organization JSON-LD (facts only).
- Route error boundary (`app/error.tsx`, Next 16 `retry` API).
- Security headers: nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy and HSTS. `poweredByHeader` is off.
- `vercel.json` pins the Next.js framework preset (the Vercel project was still set to the static prototype's "Other").
- `docs/LAUNCH.md`: asset list, content to confirm, integrations, go-live steps.

## [0.6.0] — 2026-12-07 — Contact

### Added
- `/contact` with a split layout: message form (RHF + Zod, interest select, honeypot) and direct channels (email and socials render only when configured).
- School, workshop and bootcamp cards that preselect the inquiry type and focus the form.
- `sendContactMessage` server action: validates, then returns an honest `unavailable`.
- Shared `Field` / `fieldClass` in `src/components/forms/form-field.tsx` (used by booking and contact).

### Removed
- `src/data/pages.ts` and `ComingSoonSection`, now that all six pages are built.

## [0.5.0] — 2026-12-07 — Resources

### Added
- `/resources` page with these sections: quick links, blunder-check guide, Puzzle of the Week, video previews, filterable articles, Digest sign-up and CTA.
- **Puzzle of the Week.** Morphy's Opera Game finish, mate in 2. The solution was verified with chess.js as the unique mating line.
  - Moves: drag, click-to-move (legal targets shown) or a typed-SAN input for keyboard and screen-reader users.
  - Feedback for wrong and illegal moves; the opponent replies automatically; alternative mates are accepted.
  - Hint, show-solution playback, reset and an explanation once solved. Reduced motion turns off piece animation.
- `EmailCaptureForm`, generalised from the footer form. It takes `list` ("digest" | "blunder-guide"), `tone` and `size`, and gives honest per-list `unavailable` messages.
- Dependencies: `chess.js` 1.4 (BSD-2), `react-chessboard` 5.12 (MIT).

### Changed
- The planned Chessground is **replaced by react-chessboard**: Chessground is GPL-3.0, which is unsuitable for a closed commercial site.

### Fixed
- On mobile (<414px) the guide and digest grids widened the layout viewport, because an implicit grid track was sized to the email form's min-content width. Both grids now use `grid-cols-1`.

## [0.4.0] — 2026-12-07 — Pricing & booking

### Added
- `/pricing` page: package cards, a session request widget, an FAQ and a CTA.
- **Currency toggle (USD / EUR / GBP).**
  - Uses Radix RadioGroup with a gliding pill.
  - Prices roll when the currency changes, and bundle savings are recalculated per currency.
  - The choice is remembered in `localStorage`. The first visit defaults from the browser locale (en-GB → GBP, euro-area → EUR, otherwise USD).
  - Per-currency price points live in `src/data/pricing.ts`. They are not live conversions.
- **Booking request flow** (`#booking`). No booking tool is connected.
  - Steps: session type, then calendar (28-day window, coaching days only, client-side dates), then preferred time, then details (RHF + Zod), then result.
  - The server action `requestBooking` validates and returns `unavailable`. Nothing is sent, stored or charged, and the UI says so.
- Package CTAs preselect the session, scroll to the booking widget and move focus into it.
- `danger` colour token, remapped on dark surfaces.
- New modules:
  - `src/lib/pricing.ts`, `src/lib/dates.ts`, `src/hooks/use-client-now.ts`,
  - `src/lib/validation/booking.ts`, `src/lib/actions/booking.ts`,
  - `src/components/booking/*`, `src/components/sections/pricing/*`.

### Changed
- `src/types/booking.ts` rewritten around `Currency`, `PriceList`, `SessionType` and request status.
- The site-wide "Book a Free Assessment" CTA now lands on a working booking section (it previously led to a placeholder).

## [0.3.0] — 2026-12-07 — About page

### Added
- `/about` page:
  - centred hero with a Nimzo-Indian notation ticker,
  - founder story: sticky portrait with a curtain reveal and scroll drift, drop-cap biography, credential grid with counters,
  - philosophy cards whose "over …" phrases get crossed out on view, like refuted moves,
  - four audience groups, a pull quote on a pale band, and a discovery-call CTA.
- `src/data/about.ts` with a single `coach` object. While `coach.verified` is `false`, a visible "Sample profile · not a real coach" marker is shown. The sample portrait is AI-generated (`public/portraits/coach-sample.png`).
- `AnimatedCounter` `grouping` option (ratings render as "2584", not "2,584").

### Fixed
- `ImageReveal` never revealed: Chromium's IntersectionObserver honours the target's own `clip-path`, so a target starting at `inset(100%)` never intersected. Visibility is now observed on an unclipped wrapper, and the clip runs on inner layers.

## [0.2.0] — 2026-12-07 — Programs page

### Added
- `/programs` page:
  - left-aligned hero with a Ruy Lopez notation ticker,
  - progression path (rank line drawn by Motion, staggered milestones),
  - sticky tier navigator,
  - four tier deep-dives (who it's for, target outcome, curriculum, CTA),
  - "Choose your format" section and the closing CTA.
- `src/data/programs.ts`: the single source for tiers and formats. Offering claims carried over from the mockups are flagged `confirm`.
- `PageHero` `align` prop (`center` | `left`).
- `ruyLopezLine` notation.

### Changed
- Homepage tier cards derive from `programTiers`, so the two can't drift apart.
- Format CTAs link only to pages that exist:
  - private coaching goes to `/pricing`,
  - cohorts and reviews go to `/contact`, instead of a cohort schedule or upload page that doesn't exist.

## [0.1.0] — 2026-12-07 — Foundation

### Added
- Next.js 16 App Router app (TypeScript strict, Tailwind v4, ESLint), with `cacheComponents` and `partialPrefetching`.
- Design-token system in `globals.css`:
  - brand scales (royal, ember, cream, graphite) and semantic tokens,
  - `surface-royal` / `surface-dark` scopes,
  - a fluid type scale with radius, shadow and easing tokens.
- Typography: Newsreader (serif), Geist (sans), Geist Mono (notation).
- Motion system (`src/animations/`): tokens, variants, presets, Motion config, GSAP/ScrollTrigger helpers and route-transition mapping.
- Animation components: Reveal, StaggerContainer/Item, TextReveal, ImageReveal, AnimatedCounter, PageTransition, MotionProvider.
- Route transitions on React `<ViewTransition>`, with a distinct enter identity for each of the six pages and an anchored header.
- Layout and navigation:
  - sticky SiteHeader with a scroll state and a `layoutId` active indicator,
  - Radix-based mobile sheet,
  - SiteFooter with a newsletter form, and a skip link.
- UI components: Button/ButtonLink (with a magnetic option), Badge, Card (interactive spotlight), SectionHeading, StatCounter, TestimonialCard, CTASection, Accordion, Tabs, Logo.
- Homepage:
  - animated Najdorf hero board (knight's L-move, arrow draw, eval swing),
  - notation ticker,
  - difference, tiers, method (scroll-scrubbed) and proof sections, plus the CTA.
- Shells for Programs, About, Pricing, Resources and Contact, plus a 404 page.
- Newsletter boundary: Zod validation on client and server; the server action returns an honest `unavailable` state.
- Typed domain boundaries for chess, content and booking.
- Docs: AGENTS.md, README, DESIGN, ARCHITECTURE, ANIMATIONS, IMPLEMENTATION_PLAN.

### Changed
- The static Stitch prototype (HTML, GSAP script, `vercel.json`, the original DESIGN/ANIMATION docs) moved to `prototype/` as a reference.
- `.gitignore` rewritten as UTF-8 (it was UTF-16, so git ignored its rules).
