# Next Move

Premium chess coaching website: Home, Programs, About, Pricing, Resources, Contact.
Built as a private-academy experience with editorial typography, a royal blue / ember /
cream palette and a deliberate motion system.

> **Status:** foundation phase. The design system, global layout, motion and
> route-transition architecture and the homepage are built. The five inner pages have
> their heroes, closing CTAs and a list of planned sections. See `docs/IMPLEMENTATION_PLAN.md`.

## Getting started

Requires Node.js ≥ 20.9 (developed on Node 25, npm 11).

```bash
npm install
cp .env.example .env.local   # optional; sets NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## Dependencies

| Package | Why |
|---|---|
| `next` 16, `react` 19.3 | App Router, React Server Components, `<ViewTransition>` |
| `tailwindcss` 4 | Styling via CSS-first design tokens |
| `motion` | Component and UI motion: reveals, springs, layout, presence |
| `gsap`, `@gsap/react` | Hero timeline, ScrollTrigger scroll storytelling, parallax |
| `radix-ui` | Accessible primitives: Dialog, Accordion, Tabs |
| `lucide-react` | Icons, including the chess piece set |
| `react-hook-form`, `zod`, `@hookform/resolvers` | Forms and validation (client and server) |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Component variants and class merging (shadcn/ui conventions) |

These were evaluated and **deliberately left out for now**:

- **Lenis.** Native scrolling works well with view transitions and scroll restoration, so smooth scrolling adds no real value yet.
- **Chess board.** `react-chessboard` (MIT) + `chess.js` (BSD-2) power the Resources puzzle. Chessground was avoided because it is GPL-3.0.
- **shadcn/ui CLI components.** `components.json` is configured, so `npx shadcn add <component>` works when a component is needed.

## Project layout

```
src/app          routes (App Router), globals.css (design tokens)
src/animations   motion tokens, variants, presets, GSAP helpers, route transitions
src/components   layout · navigation · hero · sections · chess · animation · forms · ui
src/config       routes + site config
src/data         typed page content (placeholders flagged)
src/lib          utils, chess helpers, validation schemas, server actions
src/styles       view-transition CSS
prototype/       original static Stitch prototype + mockups (reference only)
docs/            DESIGN · ARCHITECTURE · ANIMATIONS · IMPLEMENTATION_PLAN
```

Contributors and AI agents must read [`AGENTS.md`](AGENTS.md) first.

## Deployment

Vercel. The project link in `.vercel/` is preserved. The old static `vercel.json` routes
were moved to `prototype/vercel.json` because Next.js now handles routing.
**Before the next deploy**, check that the Vercel project's Framework Preset is
*Next.js*. It was previously serving static HTML.
