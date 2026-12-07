import type { SanMove } from "@/types/chess";

export type Puzzle = {
  id: string;
  title: string;
  players: string;
  event: string;
  fen: string;
  /** Side the visitor plays. */
  playerColor: "white" | "black";
  prompt: string;
  difficulty: string;
  /** Full main line, alternating visitor / opponent moves. Verified with chess.js. */
  solution: SanMove[];
  hint: { square: string; text: string };
  explanation: string;
};

/**
 * Puzzle of the week. Solutions are machine-verified (unique mating first move)
 * before publishing — see docs/IMPLEMENTATION_PLAN.md (Phase 4).
 */
export const puzzleOfTheWeek: Puzzle = {
  id: "opera-game-1858",
  title: "The Opera Game finish",
  players: "Paul Morphy vs. Duke Karl of Brunswick & Count Isouard",
  event: "Paris Opera, 1858",
  fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16",
  playerColor: "white",
  prompt: "White to play and mate in 2",
  difficulty: "1200–1500",
  solution: ["Qb8+", "Nxb8", "Rd8#"],
  hint: { square: "b3", text: "Your queen can give up her life to deflect the only defender of d8." },
  explanation:
    "Morphy sacrifices the queen on b8. The knight must capture, leaving d8 undefended, and the rook mates, supported by the bishop on g5. Every piece in White's camp takes part — the essence of rapid development.",
};
