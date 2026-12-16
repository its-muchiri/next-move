/**
 * Homepage content.
 *
 * ⚠ PLACEHOLDER CONTENT: the testimonial, the statistics, the "rated 4.9/5"
 * line and the coach credentials come from the design mockups and are NOT
 * verified facts. Replace every item marked `placeholder` with real, provable
 * data before launch (or remove it).
 */
import { Crosshair, Route, SearchCheck } from "lucide-react";
import type { Feature, MethodStep, ProgramTier, Stat, Testimonial } from "@/types/content";
import { routes } from "@/config/routes";
import { programTiers } from "./programs";

export const heroContent = {
  eyebrow: "Chess Kenya accredited coaching",
  titleLines: ["Stop guessing.", "Start calculating."],
  description:
    "Master deep positional understanding and razor-sharp calculation through structured 1-on-1 mentorship with an accredited chess trainer.",
  /** placeholder */
  proof: { rating: "4.9/5", students: "1,200+ students" },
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
  note: "Tailored 1-on-1 pacing · Personal training plan",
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
export const trustMarks = ["Chess Kenya accredited trainer", "FIDE-registered coach", "1-on-1 & group coaching", "Online, worldwide"];

export const homeCta = {
  title: "Ready to make your next move count?",
  description:
    "Book a complimentary 30-minute diagnostic session. A coach will assess your calculation, find your blind spots and map the path to your next rating milestone.",
  note: "No credit card required · 30-minute diagnostic",
};

