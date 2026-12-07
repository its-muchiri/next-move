/**
 * About page content.
 *
 * ⚠ SAMPLE PROFILE: the coach's name, title, rating, biography, statistics and
 * portrait come from the design mockups. The portrait is AI-generated and the
 * person is fictional. While `coach.verified` is false, the page shows a visible
 * "Sample profile" marker. Replace everything below with the real coach's
 * details and photo, then set `verified: true`.
 */
import { BrainCircuit, Eye, Microscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const coach = {
  verified: false,
  name: "Julian Sterling",
  title: "Grandmaster",
  shortTitle: "GM",
  role: "Founder & head coach",
  peak: "Peak FIDE 2584",
  portrait: {
    src: "/portraits/coach-sample.png",
    alt: "Sample portrait: a coach in a navy blazer seated at a wooden chessboard in a library.",
    width: 896,
    height: 1200,
  },
};

export type Credential = {
  value: number | string;
  prefix?: string;
  suffix?: string;
  /** Set false for ratings. */
  grouping?: boolean;
  label: string;
  detail: string;
};

const credentials: Credential[] = [
      { value: 2584, grouping: false, label: "FIDE peak", detail: "Grandmaster" },
      { value: 12, suffix: "+", label: "Years coaching", detail: "Full-time" },
      { value: 450, suffix: "+", label: "Students", detail: "1200 to FM norms" },
      { value: "3×", label: "Champion", detail: "Olympiad team member" },
    ];

export const aboutPage = {
  hero: {
    eyebrow: "Chess pedagogy & philosophy",
    title: "Meet your coach",
    description:
      "Methodical calculation, psychological clarity and title-level mentorship, built to break rating plateaus for good.",
  },
  story: {
    eyebrow: "Founder & head coach",
    headline: "Chess isn't about memorising moves. It's about how you reason under pressure.",
    paragraphs: [
      "Like many dedicated players, I spent my formative competitive years memorising opening books and chasing computer novelties. Yet the painful losses kept coming, not from gaps in theory but from mental fatigue, calculation shortcuts and panicked time scrambles.",
      "The turning point came when I set dogma aside and immersed myself in classical calculation discipline and Kotov's candidate-move method. Turning intuition into a structured thinking process changed my results and, later, the results of the players I coach.",
      "Club players rarely lose because they lack engine lines. They lose because of disordered calculation and unchecked emotional habits. Next Move exists to replace superficial study with clear, rigorous reasoning.",
    ],
    credentials,
  },
  philosophy: {
    eyebrow: "Core pedagogy",
    title: "The Next Move philosophy",
    description: "Active training in place of passive consumption.",
    principles: [
      {
        icon: Eye,
        title: "Active visualisation drills",
        over: "passive video watching",
        description:
          "Watching videos feels like learning. We train working memory instead: blindfold board geometry, multi-move candidate trees and tactical stamina at real game tempo.",
        focus: "Calculation depth",
      },
      {
        icon: BrainCircuit,
        title: "Decision-making frameworks",
        over: "memorised engine lines",
        description:
          "An engine evaluation is useless if you don't understand the position. We build clear decision rules: pawn-structure diagnosis, prophylactic questions and simplification principles.",
        focus: "Strategic judgement",
      },
      {
        icon: Microscope,
        title: "Honest, personal analysis",
        over: "superficial blunder checks",
        description:
          "We go through your losses move by move to find what actually caused each mistake: time-trouble panic, tactical blind spots or giving up too early in defence.",
        focus: "Root-cause diagnosis",
      },
    ] satisfies { icon: LucideIcon; title: string; over: string; description: string; focus: string }[],
  },
  audiences: {
    eyebrow: "Who I work with",
    title: "Coaching for every stage of the climb",
    description: "The method adapts to your level, your schedule and your competitive goals.",
    groups: [
      {
        title: "Ambitious juniors",
        description: "Young competitors chasing national podiums and rating milestones, with structured tournament preparation.",
        focus: "Calculation foundations",
      },
      {
        title: "Adult improvers",
        description: "Professionals returning to chess or learning later in life who need efficient study around a busy career.",
        focus: "High-efficiency study",
      },
      {
        title: "Club players",
        description: "Dedicated players stuck on a 1300–1700 plateau who want to end chronic tactical oversights.",
        focus: "Plateau breakthrough",
      },
      {
        title: "Tournament competitors",
        description: "Title aspirants who need repertoire work, psychological resilience and master endgame technique.",
        focus: "Title preparation",
      },
    ],
  },
  quote: {
    text: "The board never lies. When disciplined calculation replaces emotional intuition, fear fades, and every position shows its natural path.",
  },
  cta: {
    title: "Ready to transform your chess thinking?",
    description: "Book a free 30-minute discovery call to talk through your rating goals and a diagnostic roadmap.",
    note: "No credit card required · Complimentary game diagnostic",
  },
};
