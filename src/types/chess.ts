/**
 * Chess domain types. Shared by decorative boards today and by the future
 * interactive layer (Chessground for rendering, chess.js for legality).
 */
export type File = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";
export type Rank = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
export type Square = `${File}${Rank}`;

export type PieceColor = "white" | "black";
export type PieceRole = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";

export type PlacedPiece = { square: Square; color: PieceColor; role: PieceRole };

/** A move in Standard Algebraic Notation, e.g. "Nxd5" or "O-O". */
export type SanMove = string;

/** A short, annotated move used for decorative/demo animations. */
export type DemoMove = {
  from: Square;
  to: Square;
  san: SanMove;
  /** Optional annotation glyph shown with the move, e.g. "!" or "!!". */
  glyph?: string;
};

/** Engine evaluation in pawns from White's point of view. */
export type Evaluation = { score: number; depth: number };

/** Puzzle state boundary for the Resources page (not implemented yet). */
export type PuzzleState = {
  fen: string;
  solution: SanMove[];
  status: "idle" | "solving" | "solved" | "failed";
};
