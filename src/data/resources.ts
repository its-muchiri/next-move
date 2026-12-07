/**
 * Resources page content.
 *
 * Status is explicit: nothing below links to a video, PDF or article that does
 * not exist. Items marked `status: "coming-soon"` render as previews with a
 * "Coming soon" label. When a piece is published, set `status: "published"`
 * and add its `href`.
 */
import { BookOpenText, FileDown, Puzzle, Clapperboard } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PublishStatus = "published" | "coming-soon";

export const resourcesPage = {
  hero: {
    eyebrow: "Open pedagogy & curated repertoires",
    title: "Free chess resources",
    description:
      "See how we teach before you commit: calculation routines, endgame theory and tactical training for club players.",
  },
  quickLinks: [
    { label: "Blunder checklist", detail: "PDF guide", href: "#guide", icon: FileDown },
    { label: "Puzzle of the week", detail: "Interactive", href: "#puzzle", icon: Puzzle },
    { label: "Video lessons", detail: "Masterclasses", href: "#videos", icon: Clapperboard },
    { label: "Articles", detail: "Annotated studies", href: "#articles", icon: BookOpenText },
  ] satisfies { label: string; detail: string; href: string; icon: LucideIcon }[],
  guide: {
    eyebrow: "Essential training guide",
    title: "The 5-step blunder check",
    description:
      "The candidate-move routine we teach every student to stop impulsive moves and hold critical positions under pressure.",
    status: "coming-soon" as PublishStatus,
    format: "PDF · 24 pages",
    steps: [
      { title: "The two-second safety scan", detail: "Checks, captures and threats — for both sides — before every move." },
      { title: "King-safety audit", detail: "Spot loose squares and undefended pieces around both kings." },
      { title: "Candidate-move triage", detail: "Shortlist, compare and verify, using Kotov's method made practical." },
    ],
  },
  puzzle: {
    eyebrow: "Tactical laboratory",
    title: "Puzzle of the week",
  },
  videos: {
    eyebrow: "Video masterclasses",
    title: "Deep-dive game analysis",
    description: "Long-form lessons on calculation, openings, endgames and tournament psychology.",
    items: [
      { id: "five-moves", category: "Calculation", title: "How to calculate five moves ahead without getting tired", notation: "1. Nxe5!? dxe5 2. Qh5", length: "24 min" },
      { id: "london", category: "Openings", title: "Cracking the London System: active counter-play for Black", notation: "1. d4 d5 2. Bf4 c5!", length: "31 min" },
      { id: "rook-endgames", category: "Endgames", title: "Rook endgames: the Lucena and Philidor positions", notation: "Rd4! Kg2 Rg4+", length: "28 min" },
      { id: "time-trouble", category: "Psychology", title: "Post-mortem of a time scramble: finding the hidden save", notation: "34… Qxf2+?? 35. Kh1", length: "19 min" },
    ],
  },
  articles: {
    eyebrow: "The knowledge base",
    title: "Articles & annotated studies",
    description: "Each study ships with a downloadable, annotated PGN.",
    categories: ["Tactics", "Endgames", "Openings", "Plateaus", "Psychology"] as const,
    items: [
      { id: "1500-plateau", category: "Plateaus", title: "Why players get stuck at 1500 (and the two habits that break it)", summary: "The patterns behind long plateaus, and a weekly routine that replaces them.", readingTime: 6 },
      { id: "backward-knights", category: "Tactics", title: "The psychology of calculation: why we miss backward knight moves", summary: "Retrograde knight moves trigger a blind spot. Here's how to train it away.", readingTime: 8 },
      { id: "opposition", category: "Endgames", title: "Mastering the opposition: a step-by-step visualisation guide", summary: "King-and-pawn endings made concrete with simple visual rules.", readingTime: 5 },
      { id: "repertoire", category: "Openings", title: "Build a repertoire you understand: plans over move orders", summary: "Why memorised lines fail, and how to learn pawn structures instead.", readingTime: 9 },
      { id: "tilt", category: "Psychology", title: "Tilt control: how to play your best game after a loss", summary: "A practical reset routine between tournament rounds.", readingTime: 7 },
      { id: "forks", category: "Tactics", title: "Fork geometry: seeing double attacks before they happen", summary: "Train the knight and queen fork patterns that decide club games.", readingTime: 6 },
    ],
  },
  digest: {
    eyebrow: "Weekly pedagogy",
    title: "The Grandmaster Digest",
    description: "Every Thursday: one annotated classical game, one plateau tip and one tactical exercise.",
    points: ["Zero spam", "Weekly on Thursdays", "One-click unsubscribe"],
  },
};

export type ArticleCategory = (typeof resourcesPage.articles.categories)[number];
