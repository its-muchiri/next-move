"use client";

import { useState } from "react";
import { Chessboard } from "react-chessboard";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CheckCircle2, Eye, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePuzzle } from "@/hooks/use-puzzle";
import { toMovePairs } from "@/lib/chess/board";
import { duration, ease } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import type { Puzzle } from "@/data/puzzles";

/** Board palette from brand tokens (CSS variables, resolved by the browser). */
const LIGHT = "var(--color-cream-100)";
const DARK = "var(--color-royal-400)";
const HIGHLIGHT = "color-mix(in oklab, var(--color-ember-400) 45%, transparent)";

const statusCopy = {
  playing: null,
  opponent: { tone: "muted", text: "Opponent is replying…" },
  wrong: { tone: "error", text: "Not the strongest move — try again." },
  illegal: { tone: "error", text: "That move isn't legal in this position." },
  solved: { tone: "success", text: "Solved! That's checkmate." },
  revealed: { tone: "muted", text: "Solution played out on the board." },
} as const;

/**
 * Interactive puzzle (react-chessboard + chess.js; both permissively licensed).
 * Drag, click-to-move, or type the move in SAN for keyboard and screen-reader users.
 */
export function PuzzleBoard({ puzzle }: { puzzle: Puzzle }) {
  const p = usePuzzle(puzzle);
  const reduce = usePrefersReducedMotion();
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const done = p.status === "solved" || p.status === "revealed";

  const targets = selected ? p.legalTargets(selected) : [];
  const squareStyles: Record<string, React.CSSProperties> = {};
  if (p.lastMove) {
    squareStyles[p.lastMove.from] = { background: HIGHLIGHT };
    squareStyles[p.lastMove.to] = { background: HIGHLIGHT };
  }
  if (selected) squareStyles[selected] = { boxShadow: "inset 0 0 0 3px var(--color-ember-500)" };
  for (const t of targets) {
    squareStyles[t] = {
      ...squareStyles[t],
      backgroundImage: "radial-gradient(circle, color-mix(in oklab, var(--color-royal-900) 30%, transparent) 22%, transparent 24%)",
    };
  }
  if (p.inCheckSquare) {
    squareStyles[p.inCheckSquare] = { background: "radial-gradient(circle, var(--color-danger) 0%, transparent 72%)" };
  }
  if (p.hintShown && p.isPlayerTurn) {
    squareStyles[puzzle.hint.square] = { ...squareStyles[puzzle.hint.square], boxShadow: "inset 0 0 0 3px var(--color-ember-500)" };
  }

  const attempt = (move: Parameters<typeof p.tryMove>[0]) => {
    setSelected(null);
    return p.tryMove(move);
  };

  const onSquareClick = ({ square, piece }: { square: string; piece: { pieceType: string } | null }) => {
    if (!p.isPlayerTurn) return;
    if (selected && targets.includes(square)) {
      attempt({ from: selected, to: square });
      return;
    }
    const own = piece && piece.pieceType.startsWith(puzzle.playerColor === "white" ? "w" : "b");
    setSelected(own && square !== selected ? square : null);
  };

  const pairs = toMovePairs(p.history.map((m) => m.san));
  const message = statusCopy[p.status];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
      <div className="relative mx-auto w-full max-w-[34rem]">
        <div className="overflow-hidden rounded-lg shadow-board ring-1 ring-black/10">
          <Chessboard
            options={{
              id: `puzzle-${puzzle.id}`,
              position: p.fen,
              boardOrientation: puzzle.playerColor,
              allowDragging: p.isPlayerTurn,
              canDragPiece: ({ piece }) => p.isPlayerTurn && piece.pieceType.startsWith(puzzle.playerColor === "white" ? "w" : "b"),
              onPieceDrop: ({ sourceSquare, targetSquare }) =>
                targetSquare ? attempt({ from: sourceSquare, to: targetSquare }) : false,
              onSquareClick,
              squareStyles,
              lightSquareStyle: { backgroundColor: LIGHT },
              darkSquareStyle: { backgroundColor: DARK },
              lightSquareNotationStyle: { color: "var(--color-royal-500)", fontFamily: "var(--font-mono)", fontSize: 11 },
              darkSquareNotationStyle: { color: "var(--color-cream-100)", fontFamily: "var(--font-mono)", fontSize: 11 },
              animationDurationInMs: reduce ? 0 : 260,
              showAnimations: !reduce,
              allowDrawingArrows: true,
            }}
          />
        </div>
        <AnimatePresence>
          {p.status === "solved" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.outExpo } }}
              exit={{ opacity: 0 }}
              aria-hidden
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="flex items-center gap-2 rounded-full bg-royal-900/90 px-5 py-2.5 font-serif text-title font-semibold text-cream-50 shadow-lift">
                <CheckCircle2 className="size-5 text-ember-400" /> Checkmate
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="flex flex-col">
        <p className="eyebrow text-[0.625rem] text-cream-200/70">{puzzle.event}</p>
        <h3 className="mt-2 font-serif text-headline font-semibold text-heading">{puzzle.prompt}</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {puzzle.players} · <span className="notation">Rating {puzzle.difficulty}</span>
        </p>

        <form
          className="mt-7"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim() && attempt(typed.trim())) setTyped("");
          }}
        >
          <label htmlFor="puzzle-move" className="text-sm font-medium text-heading">
            Or type your move
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="puzzle-move"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={!p.isPlayerTurn}
              placeholder="e.g. Nf3"
              autoComplete="off"
              spellCheck={false}
              className="notation min-w-0 flex-1 rounded-md border border-border-strong bg-black/15 px-3.5 py-2.5 text-sm text-cream-50 placeholder:text-cream-200/40 focus:border-cream-200/70 focus:outline-none disabled:opacity-50"
            />
            <Button type="submit" variant="secondary" disabled={!p.isPlayerTurn || !typed.trim()}>
              Play
            </Button>
          </div>
        </form>

        <div aria-live="polite" className="mt-5 min-h-12">
          <AnimatePresence mode="wait">
            {message ? (
              <motion.p
                key={p.status}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: duration.fast } }}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium",
                  message.tone === "error" ? "text-danger" : message.tone === "success" ? "text-ember-400" : "text-muted-foreground",
                )}
              >
                {message.tone === "error" ? <XCircle aria-hidden className="size-4" /> : null}
                {message.tone === "success" ? <CheckCircle2 aria-hidden className="size-4" /> : null}
                {message.text}
              </motion.p>
            ) : p.hintShown ? (
              <motion.p key="hint" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-2 text-sm text-muted-foreground">
                <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0 text-ember-400" />
                {puzzle.hint.text}
              </motion.p>
            ) : (
              <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-muted-foreground">
                Drag a piece, or click it and then its destination.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <ol aria-label="Moves played" className="notation mt-2 min-h-16 space-y-1 text-sm text-cream-100">
          {pairs.map(({ number, white, black }) => (
            <li key={number} className="flex gap-3">
              <span className="w-6 text-cream-200/50">{number}.</span>
              <span className="w-16">{white}</span>
              <span>{black ?? ""}</span>
            </li>
          ))}
        </ol>

        {done ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: duration.slow } }}
            className="mt-4 border-l-2 border-ember-500 pl-4 text-sm leading-relaxed text-muted-foreground"
          >
            {puzzle.explanation}
          </motion.p>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <Button variant="outline" size="sm" onClick={p.showHint} disabled={p.hintShown || done}>
            <Lightbulb aria-hidden className="size-4" /> Hint
          </Button>
          <Button variant="outline" size="sm" onClick={p.reveal} disabled={done}>
            <Eye aria-hidden className="size-4" /> Show solution
          </Button>
          <Button variant="ghost" size="sm" onClick={() => { setSelected(null); setTyped(""); p.reset(); }}>
            <RotateCcw aria-hidden className="size-4" /> Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
