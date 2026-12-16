# AGENTS.md — Next Move

Read this file before changing anything. It is the contract for every coding
session (Claude Code or otherwise). Deeper detail lives in `docs/`.

## What this is

Next Move is a premium chess coaching website: six pages (Home, Programs, About,
Pricing, Resources, Contact). The brand should feel like a private international
chess academy (editorial, calm, precise), **not** an esports brand.

- `src/` — the Next.js app (the product).
- `prototype/` — the original static Stitch prototype + `screen.png` mockups.
  **Reference only.** Never import from it; never edit it to "fix" the app.
- `docs/` — DESIGN, ARCHITECTURE, ANIMATIONS, IMPLEMENTATION_PLAN.

## Stack (verified versions in package.json)

Next.js 16 App Router (`cacheComponents` + `partialPrefetching` on) · React 19.3 ·
TypeScript strict · Tailwind CSS v4 (CSS-first `@theme`, no tailwind.config) ·
Motion 15 (`motion/react`) · GSAP 3 + ScrollTrigger (`@gsap/react`) · Radix UI
(`radix-ui`) · lucide-react · React Hook Form + Zod 4 · cva + clsx + tailwind-merge ·
chess.js + react-chessboard (do **not** add Chessground: GPL-3.0).

## Commands

```bash
npm run dev      # http://localhost:3000
npm run lint     # ESLint (prototype/ is ignored)
npx tsc --noEmit # type check
npm run build    # production build — must pass before you finish
npm run verify:chess # replays every game/puzzle in src/data with chess.js: run after changing chess content
```

## Rules

1. **Read the Next.js docs bundled in `node_modules/next/dist/docs/`** before
   using a Next API you have not verified in this version (see the block below).
2. **Colours only through tokens.** Use semantic utilities (`bg-background`,
   `text-heading`, `text-muted-foreground`, `border-border`, `bg-primary`…) or
   brand scales (`royal-*`, `ember-*`, `cream-*`, `graphite-*`). No raw hex in
   components (SVG fills in the logo/board are the documented exception).
   Dark bands use `surface-royal` / `surface-dark`, which remap the semantic tokens.
3. **Orange (`ember`) is an accent**: buttons, active indicators, small highlights.
   Never a large background. Never small orange text on cream (fails contrast).
4. **Typography roles**: serif (`font-serif`, Newsreader) for headings/quotes,
   sans (`font-sans`, Geist) for UI and body, mono (`font-mono`/`notation`, Geist
   Mono) for chess notation, Elo, evaluations and numbers.
5. **Links**: in-app navigation goes through `NavigationLink` (or `ButtonLink`),
   never a bare `next/link` — it tags the route transition.
6. **Pages**: every `page.tsx` wraps its content in `<PageWrapper route="…">`.
   New routes are registered in `src/config/routes.ts` first, then given an enter
   class in `src/animations/route-transitions.ts` + keyframes in
   `src/styles/view-transitions.css`.
7. **Motion responsibilities**: Motion for component/UI motion; GSAP for
   timelines, scrubbed scroll and parallax (always inside `useGSAP` with a
   `scope` and `gsap.matchMedia()` for reduced motion); React `<ViewTransition>`
   for route transitions. Do not add other animation libraries. Animate only
   transform / opacity / clip-path (accordion height is the one exception).
   Every animation has a reduced-motion path. Timings come from
   `src/animations/transitions.ts`, never inline magic numbers.
8. **Content lives in `src/data/`**, typed by `src/types/`. Components stay
   presentational.
9. **Honesty boundaries**: no fake payments, no fake booking confirmations, no
   fake form success. Unintegrated features return an explicit "unavailable"
   state (see `src/lib/actions/newsletter.ts`). Testimonials, statistics and
   credentials in `src/data/home.ts` are **placeholders** and are labelled as such.
    The coach in `src/data/about.ts` is George Kirimi (`coach.verified = true`): state
    only facts from his licence/FIDE profile, and never invent ratings, titles or quotes.
    Never publish his licence card image.
10. **Secrets**: server-only env vars (no `NEXT_PUBLIC_` prefix) read in server
    code only. Document new vars in `.env.example`.
11. **Accessibility**: semantic landmarks, visible focus (`:focus-visible` ring
    uses `--color-ring`), keyboard support via Radix primitives, `sr-only` text for
    split/animated typography, decorative visuals `aria-hidden`.
12. **Keep docs current**: update `CHANGELOG.md` and the relevant `docs/*.md`
    when you change architecture, tokens or motion conventions.

## Where things go

| Need | Location |
|---|---|
| Route / nav item | `src/config/routes.ts` |
| Site-wide copy, CTA, socials | `src/config/site.ts` |
| Design tokens | `src/app/globals.css` (`@theme`) |
| Route transition CSS | `src/styles/view-transitions.css` |
| Motion tokens / variants / presets | `src/animations/` |
| Animation wrappers (Reveal, TextReveal…) | `src/components/animation/` |
| Primitives (Button, Card, Badge, Accordion, Tabs) | `src/components/ui/` |
| Page sections | `src/components/sections/<page>/` |
| Chess visuals / future board | `src/components/chess/`, `src/lib/chess/` |
| Server actions | `src/lib/actions/` · schemas in `src/lib/validation/` |
| Pricing, currency, booking UI | `src/data/pricing.ts`, `src/lib/pricing.ts`, `src/components/booking/` |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
