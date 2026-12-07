# Design System: Next Move

Visual reference: `prototype/*/screen.png` (six Stitch mockups) and the mood board
(blue painted door: `#014C8F`, `#E97619`, `#EFDDC9`). The older dark, 0-radius
spec in `prototype/next_move/DESIGN.md` is **superseded** by this document.

## Personality

A private international chess academy. It should feel editorial, calm, precise and
trustworthy, and suggest measurable improvement. Chess details (notation, board
geometry, engine readouts, knight's-move paths) are woven in quietly, never gamified.

## Colour

All colours are CSS variables declared in `src/app/globals.css` (`@theme`).

| Role | Token | Value | Use |
|---|---|---|---|
| Royal blue | `royal-500` | `#014C8F` | Heroes, CTA bands, headings on light surfaces, brand |
| Ember | `ember-500` | `#E97619` | Primary buttons, active indicators, small highlights only |
| Cream | `cream-200` | `#EFDDC9` | Main page background, headings on blue |
| Graphite | `graphite-500` | `#3A4859` | Header, footer, method band, dark surfaces |
| Ink | `royal-900` | `#0A2540` | Text on ember, board frame |
| Off-white | `cream-50` | `#FBF7F1` | Alternate light band, light text on dark surfaces |
| Pale blue | `royal-100` | `#DCE8F4` | Accent surface (chips, pale bands) |

### Semantic tokens

`background`, `foreground`, `heading`, `muted-foreground`, `card`,
`card-foreground`, `accent-surface`, `border`, `border-strong`, `primary(-hover/-foreground)`,
`secondary(-hover/-foreground)`, `ring`, `danger` (validation errors: `#a83a0c` on light surfaces, a light coral on dark ones).

The surface utilities `surface-royal` and `surface-dark` **remap** these tokens, so any
component placed on a blue or graphite band adapts with no extra props. `surface-pale` and
`surface-offwhite` change only the background.

### Contrast rules

- Body text on cream: `#1B2633`. Muted text: `#4F5B69`. Both pass AA.
- Text on ember is always ink (`#0A2540`), about 5.3:1.
- Ember on cream or blue is under 4.5:1, so **never use it for small text**. It is fine for icons, rules and large display marks.
- The focus ring is royal on light surfaces and cream-50 on dark ones (handled by the surface scopes).

## Typography

| Role | Family | Token | Use |
|---|---|---|---|
| Editorial serif | Newsreader (variable, opsz, italic) | `font-serif` | Headings, hero titles, quotes |
| Interface sans | Geist | `font-sans` | Body, navigation, buttons, forms, labels |
| Monospace | Geist Mono | `font-mono`, `.notation` | Notation, Elo, evaluations, numbers |

Newsreader was chosen over Instrument Serif because the mockups need **bold** serif
headings, and Instrument Serif ships only one weight.

Fluid scale (`clamp`, roughly 375 to 1440px): `text-display`, `text-headline-lg`,
`text-headline`, `text-title`, `text-quote`, `text-body-lg`, `text-label`, plus the
`eyebrow` utility (uppercase, 0.14em tracking).

Headings pair an upright line with an italic one ("Stop guessing. *Start calculating.*").

## Layout

- Container: `container-site`, max 80rem, with fluid gutters from 1.25 to 2.5rem.
- Section rhythm: `section-y` (4.5 to 8.5rem) and `section-y-sm`.
- Grids: 12-column on desktop for heroes and editorial splits. Cards use 1 → 2 → 3 or 4 columns.
- Header: sticky, 4.5rem tall, and it never changes height.

## Shape and depth

- Radius: `sm` 6px, `md` 10px (buttons, inputs), `lg` 14px, `xl` 20px (cards), `2xl` 28px (feature panels). Badges are pills.
- Borders: hairline, using the `border` and `border-strong` tokens.
- Shadows: `shadow-soft` (resting cards), `shadow-lift` (hover and featured), `shadow-ember` (primary button hover), `shadow-board` (hero board).

## Components

The **Button** comes in four variants: `primary` (ember), `secondary` (royal), `outline` and `ghost`. Sizes are `sm`, `md` and `lg`. Options:
- `withArrow`: an arrow that nudges forward on hover.
- `magnetic`: a magnetic pull, for hero and CTA buttons only.

Other components:
- **Card**: `default`, `flat`, `featured` (ember ring). `interactive` adds a hover lift and a cursor spotlight.
- **Badge**: `outline` (adapts to the surface), `subtle`, `accent`, `royal`. `dot` adds an ember dot.
- **Other building blocks**: SectionHeading (eyebrow, title, description, optional aside), StatCounter, TestimonialCard, CTASection, Accordion, Tabs, NewsletterForm.

## Chess visual language

- **Notation ticker:** mono text, move numbers in ember, black's moves at 60% opacity.
- **Board:** cream and `royal-400` squares, the classic Staunton-style set from react-chessboard (MIT), ember last-move highlights, and a material bar with an ember midline. Do not copy proprietary piece sets (such as Chess.com's) unless they are licensed.
- **Texture:** dot grid plus a faint board pattern on blue bands.
