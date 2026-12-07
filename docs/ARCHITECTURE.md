# Architecture

## Decisions

| Decision | Why |
|---|---|
| Migrated the static Stitch HTML into **Next.js 16 App Router** | The prototype had no framework, no shared components (six copies of the header/footer), and dead navigation. The prototype is kept in `prototype/` as a reference. |
| **Kept `cacheComponents` + `partialPrefetching`** (the create-next-app defaults in 16.5) | All pages are fully static today. When live data arrives (booking slots, Lichess), `use cache` / Suspense fits without restructuring. |
| **Route transitions use React `<ViewTransition>`**, not Motion `AnimatePresence` | With `cacheComponents`, Next keeps previous routes mounted in a hidden React `<Activity>`. An exit-animation wrapper keyed on pathname fights this and the router. `<ViewTransition>` + `<Link transitionTypes>` is the native mechanism: no duplicate rendering, no hydration risk, and it degrades to an instant swap. |
| **Tailwind v4 CSS-first tokens** | One source of truth (`@theme` in `globals.css`). The surface scopes remap semantic variables at runtime. |
| **Radix primitives** for Dialog, Accordion and Tabs | Correct focus management and ARIA without writing our own. |
| **No Lenis** | Native scrolling keeps view transitions, scroll restoration and `scroll-padding` correct. Revisit only if a section genuinely needs inertial scrolling. |

## Rendering model

- `app/layout.tsx` (server) holds the fonts, metadata, skip link, `<MotionProvider>`, `<SiteHeader>`, `<main>` and `<SiteFooter>`.
- Pages are **server components**. Interactivity is pushed down into small client leaves: animation wrappers, the header (scroll state), navigation, the board, the method section and forms.
- `"use client"` modules: everything in `components/animation/*` except `page-transition`; the header, navigation, Card, Magnetic, Accordion and Tabs; GameReplay, PuzzleBoard; HeroBackdrop; MethodSection; NewsletterForm.
- Dates ("today", time zone) are read only on the client (`useClientToday`), so prerendered HTML never bakes in a stale date.
- Animated content is server-rendered in its start state (Motion). A `<noscript>` style reveals `.nm-reveal` elements so content stays readable without JavaScript.

## Routing and navigation

- `src/config/routes.ts` is the registry: key, href, label, transition description.
- `NavigationLink` is the only in-app link. It does three things:
  - tags navigations with the `nm-nav` transition type,
  - sets `aria-current` when `trackActive` is on,
  - falls back to `<a>` (external links open in a new tab).
- Same-page hash links skip the transition.
- `PageTransition` (inside `PageWrapper`) maps `nm-nav` → `nm-enter-<route>` for entering and `nm-exit` for leaving. The keyframes are in `src/styles/view-transitions.css`.
- The header has `viewTransitionName: site-header`, so it stays fixed while content transitions.
- Browser back/forward navigates correctly but **does not animate**. This is React's documented behaviour (`popstate` skips view transitions so scroll and form state are restored).

## Folder responsibilities

```
src/app/                 routes; layout; globals.css; icon.svg; not-found
src/animations/          transitions.ts (tokens) · variants.ts · presets.ts ·
                         motion-config.ts · scroll.ts (GSAP) · route-transitions.ts
src/components/layout/   SiteHeader, SiteFooter, MainContainer/SectionContainer, PageWrapper
src/components/navigation/ NavigationLink, DesktopNavigation, MobileNavigation, ActiveNavigationIndicator
src/components/hero/     HomeHero, PageHero, HeroBackdrop, ChessNotationTicker
src/components/chess/    GameReplay (hero), PuzzleBoard, ChessPiece
src/components/sections/ CTASection, ComingSoonSection, home/*, programs/*, about/*, pricing/*
src/components/animation/ Reveal, StaggerContainer/Item, TextReveal, ImageReveal,
                         AnimatedCounter, PageTransition, MotionProvider
src/components/ui/       Button/ButtonLink, Magnetic, Badge, Card, SectionHeading,
                         StatCounter, TestimonialCard, Accordion, Tabs, Logo
src/components/forms/    NewsletterForm
src/components/booking/  PricingProvider, CurrencyToggle, AnimatedPrice, PackageCards, BookingCalendar, BookingWidget
src/lib/                 utils (cn) · chess/board.ts · validation/* · actions/*
src/types/               chess.ts · content.ts · booking.ts
src/data/                home.ts · programs.ts · about.ts · pricing.ts · pages.ts · notation.ts
```

## Functional boundaries (prepared, not yet integrated)

| Domain | Boundary today | Integration plan |
|---|---|---|
| **Forms** | Zod schemas in `lib/validation`, server actions in `lib/actions`. Both client and server validate. | Server actions call the provider using server-only env vars. They return `success` / `error` / `unavailable`. |
| **Newsletter** | `subscribeToNewsletter` validates, then returns `unavailable` | Connect the email provider and return `success` on a 2xx response |
| **Booking** | Request flow built (`components/booking/*`). `PricingProvider` shares the currency and session; `requestBooking` validates and returns `unavailable`. Times are *preferences*, not live availability. | Email the request from `requestBooking` (server-only key), or swap in a scheduling provider. Show confirmation only after the provider or email succeeds. |
| **Currency** | `useSyncExternalStore` over `localStorage` (`nm-currency`) with a locale default. Server render uses USD. | Optional: geo-IP default at the edge |
| **Chess** | `lib/chess/board.ts`; `hooks/use-puzzle.ts` (chess.js: legality, main-line checking, alternative mates accepted, auto-replies); `components/chess/puzzle-board.tsx` (react-chessboard) | Lichess API (server-side fetch) for daily puzzles. **Chessground was not used: it is GPL-3.0**, and bundling it would oblige the site to publish its client source. react-chessboard (MIT) and chess.js (BSD-2) are permissive. |
| **Lichess** | none | Public API calls from server code. A token, if ever needed, is server-only. |
| **Resources** | none | Typed content in `data/` (or a CMS later). Filters and search are client state. |

## Security

- No secrets in client code. `NEXT_PUBLIC_SITE_URL` is the only public variable.
- `.env*` is git-ignored except `.env.example`.
- Server actions re-validate all input with Zod.
- External links use `rel="noopener noreferrer"`.
