# Motion System

Motion here is **deliberate, calm and confident**. Entrances decelerate (expo-out).
Exits are quick. Nothing bounces. Chess-specific motion (knight's L-path, notation,
board reveal, evaluation swing) carries the brand. Generic fades are supporting cast.

## Who owns what

| Layer | Library | Examples |
|---|---|---|
| Route transitions | React `<ViewTransition>` + CSS | Per-page enter identities |
| Component / UI motion | Motion (`motion/react`) | Reveals, staggers, text reveals, counters, nav indicator, mobile menu, tabs, magnetic buttons |
| Timelines & scroll storytelling | GSAP + ScrollTrigger (`@gsap/react`) | Hero board choreography, method-section scrub, hero parallax |
| Micro hover states | CSS transitions | Card lift and spotlight, arrow nudge, underline |
| Marquee | CSS keyframes | Notation ticker |

## Tokens: `src/animations/transitions.ts`

- **Durations:** `instant` 0.12s · `fast` 0.24s · `base` 0.5s · `slow` 0.8s · `hero` 1.1s
- **Easing:** `outExpo` (default entrance) · `outQuart` · `inOutQuart` (wipes, draws) · `in` (exits). GSAP equivalents are in `gsapEase`; CSS equivalents are `--ease-*`.
- **Stagger:** words 0.06 · lines 0.1 · chars 0.025 · items 0.08
- **Springs:** `snappy` (press) · `smooth` (indicators, tabs) · `magnetic`

## Variants and presets

- `variants.ts` defines `fadeUp`, `fadeIn`, `slideLeft`, `slideRight`, `scaleIn`, `maskUp`, `clipReveal`, `drawPath` and `staggerContainer()`. All use `hidden` / `visible`.
- `presets.ts` defines `pressable`, `liftable`, `magnetic` and `inViewOnce`. `inViewOnce` is once only, with 20% of the element visible and a −8% bottom margin.

## Components

| Component | Behaviour |
|---|---|
| `<Reveal variant onMount delay>` | Single element. Scroll-triggered (once) or on mount. |
| `<StaggerContainer>` / `<StaggerItem>` | Staggers its children |
| `<TextReveal text by="words\|lines\|chars">` | Masked rise. A plain-text `sr-only` copy is kept for screen readers. An array gives explicit lines with their own styles. |
| `<ImageReveal>` | Clip-path curtain plus a scale settle |
| `<AnimatedCounter>` | Counts up when in view. Server-renders the final value. |
| `<Magnetic>` | Pointer pull, on fine pointers only |
| `<ActiveNavigationIndicator>` | Shared `layoutId` underline |

## Route transitions

| Page | Class | Effect |
|---|---|---|
| Home | `nm-enter-home` | Chessboard mask: alternating squares appear, then the board fills (`@property --nm-fill`) |
| Programs | `nm-enter-programs` | Horizontal clip-path wipe, left to right |
| About | `nm-enter-about` | Vertical editorial wipe, top down, settling upward |
| Pricing | `nm-enter-pricing` | Blur crossfade (cream page into blue hero) |
| Resources | `nm-enter-resources` | Expanding rounded card |
| Contact | `nm-enter-contact` | Split screen opening from the centre seam |

All pages exit through `nm-exit` (a 180ms fade). The header is anchored. The overlay ignores pointer events, so the page stays clickable.

**To add a page:**
1. Add the key in `config/routes.ts`.
2. Add a class in `animations/route-transitions.ts`.
3. Add keyframes in `styles/view-transitions.css`.
4. Wrap the page in `<PageWrapper route>`.

## Hero game replay

`GameReplay` (`src/components/chess/game-replay.tsx`) replays the finishes of real games from `src/data/famous-games.ts`:
1. After `replay.firstDelay`, it plays one move every `replay.step` from each game's `startPly`. Pieces slide over `replay.pieceMove`, using react-chessboard's own animation.
2. It holds the mating position for `replay.hold`, then cross-fades to the next game.
3. The material bar (left) is computed from the position: it is material balance, not an engine evaluation.
4. Autoplay runs only while the board is at least 40% in view, the tab is visible and the visitor hasn't paused.
5. A pause/play control satisfies WCAG 2.2.2.
6. Reduced motion shows each game's final position with no autoplay. The previous/next controls still work.

Timings live in `replay` in `src/animations/transitions.ts`.

## Rules

1. Animate only `transform`, `opacity` and `clip-path`. The accordion's measured height is the one exception.
2. GSAP code lives in `useGSAP(fn, { scope })` and uses `gsap.matchMedia()`.
   - Scrubbed and parallax effects run only when reduced motion is off, on screens of 1024px and up.
   - The reduced-motion branch sets the final state.
3. Effects are cleaned up automatically. Next's `<Activity>` hides routes instead of unmounting them, and `useGSAP` reverts on hide and replays on show.
4. Avoid continuous loops. The only loop is the notation ticker: a cheap CSS transform that pauses on hover and stops under reduced motion.
5. Never hide content with CSS for an entrance. Motion sets start states, and `.nm-reveal` plus the `<noscript>` rule keep content visible without JavaScript.
6. Above-the-fold elements use `onMount`. Everything else is scroll-triggered.
7. **Never put `whileInView` on an element whose start state is clipped** (`clip-path: inset(100%)`, `scale: 0`). Chromium's IntersectionObserver honours the target's own clip-path, so it never fires. Observe an unclipped wrapper and propagate variants to the clipped child, as `ImageReveal` does.

## Reduced motion

- **Motion:** `MotionConfig reducedMotion="user"` turns off transforms; opacity still fades.
- **GSAP:** the `matchMedia` reduced branch shows the final state.
- **CSS:** view transitions get 0s durations, the ticker stops, and transitions are clamped.
