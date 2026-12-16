/**
 * About page content.
 *
 * Coach facts come from George Kirimi's Chess Kenya Federation trainer licence
 * (Accredited Trainer, Level 2, valid 2026–2027; FIDE ID 10891820) and details
 * supplied by the site owner. Only verifiable facts appear here: no rating,
 * biography, statistics or quotes until George provides and approves them.
 * TODO(owner): add George's own story, coaching experience and a quote.
 */
import { BrainCircuit, Eye, Microscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const fideProfileUrl = "https://ratings.fide.com/profile/10891820";

export const coach = {
  verified: true,
  name: "George Kirimi",
  fullName: "Karithi George Kirimi",
  role: "Head coach",
  credential: "Chess Kenya accredited trainer · Level 2",
  portrait: {
    src: "/portraits/george-kirimi.jpg",
    alt: "George Kirimi in a white shirt, navy waistcoat and patterned tie, photographed outdoors in front of greenery.",
    width: 1569,
    height: 1600,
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
  /** Optional source link for the detail line. */
  href?: string;
};

const credentials: Credential[] = [
  { value: "Level 2", label: "Accredited trainer", detail: "Chess Kenya Federation" },
  { value: "2026–27", label: "Licence valid", detail: "Trainer licence" },
  { value: "FIDE", label: "Registered", detail: "ID 10891820", href: fideProfileUrl },
  { value: "Kenya", label: "Based in", detail: "Coaching online" },
];

export const aboutPage = {
  hero: {
    eyebrow: "Chess pedagogy & philosophy",
    title: "Meet your coach",
    description:
      "Methodical calculation, psychological clarity and personal mentorship, built to break rating plateaus for good.",
  },
  story: {
    eyebrow: "Head coach",
    headline: "Chess isn't about memorising moves. It's about how you reason under pressure.",
    paragraphs: [
      "George Kirimi is a Kenyan chess trainer, licensed by the Chess Kenya Federation as an Accredited Trainer (Level 2) and registered with FIDE.",
      "He leads coaching at Next Move, where students learn to replace memorised lines with a structured thinking process: candidate moves, disciplined calculation and honest review of their own games.",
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
