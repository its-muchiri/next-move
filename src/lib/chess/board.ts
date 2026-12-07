import type { File, Rank, Square, SanMove } from "@/types/chess";

export const FILES: File[] = ["a", "b", "c", "d", "e", "f", "g", "h"];
export const RANKS: Rank[] = ["8", "7", "6", "5", "4", "3", "2", "1"];

/** All 64 squares, a8 → h1 (top-left to bottom-right from White's side). */
export const SQUARES: Square[] = RANKS.flatMap((r) => FILES.map((f) => `${f}${r}` as Square));

/** Zero-based board coordinates from White's perspective (col 0 = a, row 0 = rank 8). */
export function squareToCoords(square: Square) {
  const col = FILES.indexOf(square[0] as File);
  const row = RANKS.indexOf(square[1] as Rank);
  return { col, row };
}

export const isLightSquare = (square: Square) => {
  const { col, row } = squareToCoords(square);
  return (col + row) % 2 === 0;
};

/** ["e4","c5","Nf3"] → [{ number: 1, white: "e4", black: "c5" }, { number: 2, white: "Nf3" }] */
export function toMovePairs(moves: SanMove[], startNumber = 1) {
  const pairs: { number: number; white: SanMove; black?: SanMove }[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push({ number: startNumber + i / 2, white: moves[i], black: moves[i + 1] });
  }
  return pairs;
}

/** Map an engine score (pawns) to White's share of the evaluation bar (0–1). */
export function evalToShare(score: number) {
  const clamped = Math.max(-8, Math.min(8, score));
  // Logistic curve: small advantages are visible, big ones saturate.
  return 1 / (1 + Math.exp(-0.55 * clamped));
}
