# Launch checklist & asset list

Everything the site still needs from the owner. Each item names the file to change.
Nothing below is faked in the meantime. Placeholders are labelled on the page or flagged in code.

## 1. Assets to provide

| Asset | Spec | Where it goes | Then |
|---|---|---|---|
| Coach portrait | 4:5 portrait, ≥1600px tall, JPG/WebP | `public/portraits/` | Update `coach.portrait` in `src/data/about.ts`, delete `coach-sample.png` |
| Coach bio, title, rating, credentials | Text, verifiable facts | `src/data/about.ts` | Set `coach.verified = true` (removes the "Sample profile" marker) |
| Logo | SVG (mark + wordmark) | `src/components/ui/logo.tsx`, `src/app/icon.svg` | Also update the mark in `src/app/opengraph-image.tsx` |
| Testimonials, statistics, rating | Real quotes with consent, provable numbers | `src/data/home.ts` | Remove each `placeholder` flag |
| Blunder-check PDF | PDF | `public/` or a file host | `resourcesPage.guide.status = "published"` in `src/data/resources.ts` |
| Video lessons | YouTube/Vimeo URLs | `src/data/resources.ts` | Add `href`, set `status: "published"` |
| Articles + PGNs | Text + `.pgn` files | `src/data/resources.ts` (or a CMS later) | Same as videos |
| Weekly puzzle | FEN + solution | `src/data/puzzles.ts` | Verify that the solution is the unique mate with chess.js |
| Social profiles | URLs | `siteConfig.social` in `src/config/site.ts` | Links render only when set |
| Contact email | Address | `siteConfig.contactEmail` | Shown on /contact when set |

## 2. Content to confirm
- Prices (USD/EUR/GBP), session lengths, coaching days and booking window: `src/data/pricing.ts`
- Program claims flagged `confirm`: `src/data/programs.ts`
- Response time and hours: `src/data/contact.ts`
- Legal drafts: `src/data/legal.ts`. Have them reviewed, then set `legalReviewed = true`.

## 3. Integrations (server-only keys; see `.env.example`)
| Feature | File | Suggested |
|---|---|---|
| Contact form delivery | `src/lib/actions/contact.ts` | Resend / Postmark |
| Digest + guide sign-ups | `src/lib/actions/newsletter.ts` | Buttondown / ConvertKit / Resend Audiences |
| Session requests | `src/lib/actions/booking.ts` | Email via the same provider, or replace the widget with Cal.com |
| Payments | n/a (invoices) | Stripe Payment Links later |

Update the privacy policy (`src/data/legal.ts`) **before** any integration goes live.

## 4. Before going live
- [ ] `NEXT_PUBLIC_SITE_URL` set in Vercel to the real domain (canonical, OG, sitemap)
- [ ] Custom domain connected
- [ ] Content Security Policy: add once the third-party embeds are chosen (`next.config.ts`)
- [ ] Lighthouse and accessibility pass on the production URL
