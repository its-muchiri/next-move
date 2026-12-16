/**
 * Programs content — the single source of truth for coaching tiers and
 * delivery formats (the homepage tier cards derive from this file).
 *
 * ⚠ CONFIRM BEFORE LAUNCH: offering details carried over from the design
 * mockups (coach titles such as "GM/IM mentor", "12 video modules", "monthly
 * GM sparring", "GM commentary", admission requirements) are product
 * promises. Each one marked `confirm` must be verified with the coach.
 */
import { MessagesSquare, UserRound, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export type CurriculumItem = { title: string; detail: string };

export type ProgramTierDetail = {
  id: "starter" | "foundation" | "improver" | "competitive";
  index: string;
  tier: string;
  name: string;
  /** Short name for compact UI (navigator, path). */
  shortName: string;
  rating: string;
  stage: string;
  /** One-liner for the progression path. */
  focus: string;
  /** Three highlights for summary cards (homepage). */
  highlights: [string, string, string];
  whoFor: string;
  outcome: string;
  curriculum: CurriculumItem[];
  cta: { label: string; href: string };
  /** confirm */
  note: string;
  featured?: boolean;
};

/** Build a WhatsApp chat link to the coach with a prefilled, URL-encoded message. */
function whatsappHref(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export const programTiers: ProgramTierDetail[] = [
  {
    id: "starter",
    index: "01",
    tier: "Tier 01",
    name: "Starter Program",
    shortName: "Starter",
    rating: "< 1000",
    stage: "Entry point",
    focus: "Tactical awareness & board geometry",
    highlights: ["Tactical awareness & board vision", "Essential opening principles", "Basic endgame technique"],
    whoFor:
      "Beginners and casual players who want a rock-solid foundation without getting lost in opening memorisation.",
    outcome: "Confident piece coordination, instant blunder awareness and a fast climb past 1000 Elo.",
    curriculum: [
      { title: "Board geometry", detail: "Intuitive sight of diagonals, open files and the four central squares." },
      { title: "Essential checkmate patterns", detail: "Back-rank, ladder, support and queen mates, executed without hesitation." },
      { title: "Opening principles", detail: "Rapid development, a stake in the centre and king safety before move ten." },
      { title: "Blunder-prevention filter", detail: "A three-step checklist that stops pieces being left en prise." },
    ],
    cta: { label: "Enrol in Starter", href: whatsappHref("Hi George, I'd like to enrol in the Starter Program.") },
    note: "Includes video modules and live tactical drills",
  },
  {
    id: "foundation",
    index: "02",
    tier: "Tier 02",
    name: "Foundation Tier",
    shortName: "Foundation",
    rating: "1000–1400",
    stage: "Intermediate",
    focus: "Positional fundamentals & clean calculation",
    highlights: ["Candidate-move generation", "Pawn structure fundamentals", "Converting won positions"],
    whoFor:
      "Club and online players stuck between 1000 and 1400 who need a reliable calculation routine to stop erratic play.",
    outcome: "No more catastrophic calculation leaks, and a dependable 1400 tournament baseline.",
    curriculum: [
      { title: "Core tactical motifs", detail: "Systematic recognition of forks, pins, skewers, deflections and discoveries." },
      { title: "King & pawn endgames", detail: "Opposition, key squares and the technique to convert won endings." },
      { title: "Structured candidate moves", detail: "Kotov's calculation tree, scaled to fast and reliable two-to-three-move checks." },
      { title: "Pacing & clock control", detail: "Replacing impulsive blitz habits with a healthy classical tempo." },
    ],
    cta: { label: "Enrol in Foundation", href: whatsappHref("Hi George, I'd like to enrol in the Foundation Tier.") },
    note: "Includes weekly diagnostic puzzle sheets and model games",
  },
  {
    id: "improver",
    index: "03",
    tier: "Tier 03",
    name: "Improver Program",
    shortName: "Improver",
    rating: "1400–1800",
    stage: "Advanced",
    focus: "Prophylaxis & structural planning",
    highlights: ["Deep calculation trees", "Middlegame planning", "Defending under pressure"],
    whoFor:
      "Experienced club competitors breaking through plateaus and pushing into 1600–1800+ territory.",
    outcome: "Strategic control of the game, the ability to out-calculate equal opponents and sustained rating growth.",
    curriculum: [
      { title: "Positional prophylaxis", detail: "Restrain the opponent's pieces and deny counterplay before you attack." },
      { title: "Pawn-structure mastery", detail: "Isolated queen's pawns, minority attacks and well-timed pawn breaks." },
      { title: "Deep candidate trees", detail: "Calculating five or more moves ahead in sharp middlegames, with disciplined blunder checks." },
      { title: "Repertoire engineering", detail: "Coherent White and Black opening files built around your style." },
    ],
    cta: { label: "Apply for Improver", href: whatsappHref("Hi George, I'd like to apply for the Improver Program.") },
    note: "Includes a monthly 1-on-1 sparring session",
    featured: true,
  },
  {
    id: "competitive",
    index: "04",
    tier: "Tier 04",
    name: "Competitive Tier",
    shortName: "Competitive",
    rating: "1800+",
    stage: "Master track",
    focus: "Tournament preparation & endgame precision",
    highlights: ["Tournament repertoire", "Complex technical endgames", "Psychological resilience"],
    whoFor:
      "Serious tournament players and title aspirants who need master-level preparation and the stamina to use it.",
    outcome: "Tournament composure, opening conviction and a direct path toward title norms.",
    curriculum: [
      { title: "Opponent preparation", detail: "Studying rivals' games to find stylistic weaknesses and targeted lines." },
      { title: "Technical endgames", detail: "Lucena, Philidor, Vančura and opposite-coloured-bishop technique." },
      { title: "Time & stress management", detail: "Precision in sudden-death finishes and late-round time trouble." },
      { title: "Post-mortem diagnostics", detail: "Engine evaluation combined with human, master-level judgement." },
    ],
    cta: { label: "Apply for Competitive", href: whatsappHref("Hi George, I'd like to apply for the Competitive Tier.") },
    note: "Admission requires a verified FIDE or national rating",
  },
];

export type CoachingFormat = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  /** confirm */
  includes: string[];
  bestFor: string;
  cta: { label: string; href: string };
};

export const coachingFormats: CoachingFormat[] = [
  {
    id: "private",
    name: "1-on-1 private coaching",
    icon: UserRound,
    description: "High-intensity instruction built entirely around your games, tendencies and goals.",
    includes: ["A dedicated accredited coach", "Personal training syllabus and PGN files", "Live board analysis and sparring"],
    bestFor: "Players who want the fastest rating progress and fully individual feedback.",
    cta: { label: "See private coaching packages", href: routes.pricing.href },
  },
  {
    id: "cohort",
    name: "Small-group cohorts",
    icon: MessagesSquare,
    description: "Four-player analytical pods working through complex themes with a coach guiding the debate.",
    includes: ["Weekly small-group masterclasses", "Structured calculation sprints", "Internal sparring tournaments"],
    bestFor: "Motivated improvers who thrive on accountability and discussion.",
    cta: { label: "Ask about the next cohort", href: routes.contact.href },
  },
  {
    id: "async",
    name: "Asynchronous reviews",
    icon: Video,
    description: "Recorded video reviews and annotated game files delivered on your schedule.",
    includes: ["Video breakdown of each classical game", "Annotated PGN with engine and human notes", "A recurring tactical-leak report"],
    bestFor: "Busy professionals who want expert oversight without fixed session times.",
    cta: { label: "Enquire about game reviews", href: routes.contact.href },
  },
];

export const programsPage = {
  hero: {
    eyebrow: "Structured mastery curriculum",
    title: "Coaching & programs",
    description:
      "A clear path from your first checkmate to tournament strength: methodical calculation, strategic discipline and mentorship built for measurable rating growth.",
  },
  path: {
    eyebrow: "Rating architecture",
    title: "The progression path",
    description: "Four milestones, each with defined benchmarks. Start where you are, and know exactly what comes next.",
  },
  formats: {
    eyebrow: "Delivery",
    title: "Choose your format",
    description: "Mentorship that fits your learning rhythm, schedule and tournament calendar.",
  },
  cta: {
    title: "Not sure which tier or format fits?",
    description:
      "Take the complimentary 30-minute diagnostic. A coach reviews your recent games and recommends your starting point.",
    note: "No credit card required",
  },
};
