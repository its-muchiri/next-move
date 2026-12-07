import { ChessBishop, ChessKing, ChessKnight, ChessPawn, ChessQueen, ChessRook, type LucideIcon } from "lucide-react";
import type { PieceColor, PieceRole } from "@/types/chess";
import { cn } from "@/lib/utils";

const icons: Record<PieceRole, LucideIcon> = {
  king: ChessKing,
  queen: ChessQueen,
  rook: ChessRook,
  bishop: ChessBishop,
  knight: ChessKnight,
  pawn: ChessPawn,
};

/** Vector piece. Decorative — the parent board supplies the accessible description. */
export function ChessPiece({ role, color, className }: { role: PieceRole; color: PieceColor; className?: string }) {
  const Icon = icons[role];
  return (
    <Icon
      aria-hidden
      strokeWidth={1.6}
      className={cn(
        "size-[74%] drop-shadow-[0_2px_2px_rgb(0_0_0/0.25)]",
        color === "white" ? "fill-cream-50 text-royal-900" : "fill-royal-900 text-royal-900",
        className,
      )}
    />
  );
}
