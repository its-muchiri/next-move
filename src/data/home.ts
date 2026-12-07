/**
 * Homepage content.
 *
 * ⚠ PLACEHOLDER CONTENT: the testimonial, the statistics, the "rated 4.9/5"
 * line and the coach credentials come from the design mockups and are NOT
 * verified facts. Replace every item marked `placeholder` with real, provable
 * data before launch (or remove it).
 */
import { Crosshair, Route, SearchCheck } from "lucide-react";
import type { DemoMove, Evaluation, PlacedPiece } from "@/types/chess";
import type { Feature, MethodStep, ProgramTier, Stat, Testimonial } from "@/types/content";
import { routes } from "@/config/routes";
import { programTiers } from "./programs";

export const heroContent = {
  eyebrow: "FIDE & Grandmaster mentorship",
  titleLines: ["Stop guessing.", "Start calculating."],
  description:
    "Master deep positional understanding and razor-sharp calculation through structured 1-on-1 mentorship with titled coaches.",
  /** placeholder */
  proof: { rating: "4.9/5", students: "1,200+ students" },
};

/**
 * Hero board: Najdorf English Attack, move 16, before the thematic Nd5 sacrifice.
 * FEN: 2r2rk1/1bq1bpp1/p2ppn1p/1p6/3NP1PP/2N1BP2/PPPQ4/2KR3R w - - 0 16
 * Legality checked with chess.js: Nd5 is legal, and Bxd5, exd5 and Nxd5 are all possible replies.
 * (An earlier version left out White's c2 pawn, so the c3 knight was pinned on the
 * c-file by Qc7/Rc8 and Nd5 was illegal.) Re-check legality whenever this position changes.
 */
export const heroPosition: PlacedPiece[] = [
  { square: "c1", color: "white", role: "king" },
  { square: "d1", color: "white", role: "rook" },
  { square: "h1", color: "white", role: "rook" },
  { square: "d2", color: "white", role: "queen" },
  { square: "e3", color: "white", role: "bishop" },
  { square: "c3", color: "white", role: "knight" },
  { square: "d4", color: "white", role: "knight" },
  { square: "e4", color: "white", role: "pawn" },
  { square: "f3", color: "white", role: "pawn" },
  { square: "g4", color: "white", role: "pawn" },
  { square: "c2", color: "white", role: "pawn" },
  { square: "b2", color: "white", role: "pawn" },
  { square: "h4", color: "white", role: "pawn" },
  { square: "a2", color: "white", role: "pawn" },
  { square: "g8", color: "black", role: "king" },
  { square: "f8", color: "black", role: "rook" },
  { square: "c8", color: "black", role: "rook" },
  { square: "c7", color: "black", role: "queen" },
  { square: "b7", color: "black", role: "bishop" },
  { square: "e7", color: "black", role: "bishop" },
  { square: "f6", color: "black", role: "knight" },
  { square: "d6", color: "black", role: "pawn" },
  { square: "e6", color: "black", role: "pawn" },
  { square: "b5", color: "black", role: "pawn" },
  { square: "a6", color: "black", role: "pawn" },
  { square: "f7", color: "black", role: "pawn" },
  { square: "g7", color: "black", role: "pawn" },
  { square: "h6", color: "black", role: "pawn" },
];

export const heroMove: DemoMove = { from: "c3", to: "d5", san: "Nd5", glyph: "!" };
/** Illustrative values for the animation. Not engine output: verify before presenting them as analysis. */
export const heroEvaluation: { before: Evaluation; after: Evaluation } = {
  before: { score: 0.32, depth: 18 },
  after: { score: 1.34, depth: 26 },
};

export const differenceSection = {
  eyebrow: "Systematic progression",
  title: "The Next Move difference",
  description:
    "Chess isn't intuition alone. It is structured calculation, prophylactic discipline and decision-making that holds under pressure.",
  features: [
    {
      title: "Structured curriculum",
      description:
        "Step-by-step syllabi tailored to your rating. Eliminate blind spots and build lasting understanding instead of browsing tutorials.",
      icon: Route,
      linkLabel: "Explore programs",
      href: routes.programs.href,
    },
    {
      title: "Calculation mastery",
      description:
        "Candidate-move methodology that trains you to see four and five moves ahead with speed, precision and confidence on the clock.",
      icon: Crosshair,
      linkLabel: "See the method",
      href: "#method",
    },
    {
      title: "Personalised analysis",
      description:
        "Deep post-mortems of your classical and rapid games to uncover the recurring tactical and positional leaks holding you back.",
      icon: SearchCheck,
      linkLabel: "Book an assessment",
      href: `${routes.pricing.href}#booking`,
    },
  ] satisfies Feature[],
};

export const tiersSection = {
  eyebrow: "Targeted milestones",
  title: "Find your level",
  description: "Programs designed around your rating bracket and competitive ambitions.",
  note: "Tailored 1-on-1 pacing · FIDE syllabus mapped",
  tiers: programTiers.map((t) => ({
    id: t.id,
    tier: t.tier,
    name: t.shortName,
    rating: t.rating,
    points: [...t.highlights],
    featured: t.featured,
  })) satisfies ProgramTier[],
};

export const methodSection = {
  eyebrow: "The method",
  title: "Every session is a move with a purpose",
  description: "A repeatable four-phase cycle that turns analysis into rating points.",
  steps: [
    {
      index: "01",
      title: "Diagnose",
      description: "We analyse your recent games to find the patterns that actually cost you points.",
      notation: "?!",
    },
    {
      index: "02",
      title: "Plan",
      description: "A personal roadmap: openings to fix, structures to learn, calculation targets to hit.",
      notation: "⩲",
    },
    {
      index: "03",
      title: "Train",
      description: "Live 1-on-1 sessions and targeted drills that build calculation depth and accuracy.",
      notation: "!",
    },
    {
      index: "04",
      title: "Review",
      description: "Tournament games are reviewed move by move, and the plan adapts to the results.",
      notation: "+−",
    },
  ] satisfies MethodStep[],
};

/** placeholder */
export const featuredTestimonial: Testimonial = {
  quote:
    "Before Next Move, I spent three years stuck around 1550 playing endless blitz. Six months of calculation training and weekly game reviews later, I'm at 1890 FIDE. The clarity in complex positions is night and day.",
  name: "David V.",
  detail: "Improver cohort",
  result: "1550 → 1890",
};

/** placeholder */
export const proofStats: Stat[] = [
  { value: 310, prefix: "+", label: "Average rating gain in six months" },
  { value: 94, suffix: "%", label: "Students who report better tournament results" },
  { value: 15000, suffix: "+", label: "Classical games analysed move by move" },
];

/** placeholder */
export const trustMarks = ["International Master & GM coaches", "FIDE trainers", "Former national champions", "FIDE syllabus mapped"];

export const homeCta = {
  title: "Ready to make your next move count?",
  description:
    "Book a complimentary 30-minute diagnostic session. A coach will assess your calculation, find your blind spots and map the path to your next rating milestone.",
  note: "No credit card required · 30-minute diagnostic",
};

