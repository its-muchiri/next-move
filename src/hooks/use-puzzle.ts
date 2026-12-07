"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Move, type Square } from "chess.js";
import type { Puzzle } from "@/data/puzzles";

export type PuzzleStatus = "playing" | "opponent" | "wrong" | "illegal" | "solved" | "revealed";

const OPPONENT_DELAY = 550;

/**
 * Puzzle engine on chess.js. The visitor's move is accepted if it matches the
 * main line — or, on the final move, if it delivers checkmate (alternative
 * mates are correct too). Opponent replies are played automatically.
 */
export function usePuzzle(puzzle: Puzzle) {
  const game = useRef(new Chess(puzzle.fen));
  const timer = useRef<number | null>(null);
  const [fen, setFen] = useState(puzzle.fen);
  const [history, setHistory] = useState<Move[]>([]);
  const [status, setStatus] = useState<PuzzleStatus>("playing");
  const [hintShown, setHintShown] = useState(false);

  const clearTimer = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => clearTimer, []);

  const sync = () => {
    setFen(game.current.fen());
    setHistory(game.current.history({ verbose: true }));
  };

  const playOpponent = useCallback(
    (ply: number) => {
      const reply = puzzle.solution[ply];
      if (!reply) return;
      setStatus("opponent");
      timer.current = window.setTimeout(() => {
        game.current.move(reply);
        sync();
        setStatus("playing");
      }, OPPONENT_DELAY);
    },
    [puzzle.solution],
  );

  /** Try a visitor move. Returns true if the piece should stay where it was dropped. */
  const tryMove = useCallback(
    (move: string | { from: string; to: string; promotion?: string }) => {
      if (status !== "playing" && status !== "wrong" && status !== "illegal") return false;
      const ply = game.current.history().length;
      const expected = puzzle.solution[ply];
      const probe = new Chess(game.current.fen());
      let played: Move;
      try {
        played = probe.move(typeof move === "string" ? move : { promotion: "q", ...move });
      } catch {
        setStatus("illegal");
        return false;
      }
      const isFinal = ply === puzzle.solution.length - 1;
      const correct = played.san === expected || (isFinal && probe.isCheckmate());
      if (!correct) {
        setStatus("wrong");
        return false;
      }
      game.current.move(played.san);
      sync();
      if (isFinal || ply + 1 >= puzzle.solution.length) {
        setStatus("solved");
      } else {
        playOpponent(ply + 1);
      }
      return true;
    },
    [status, puzzle.solution, playOpponent],
  );

  const reset = useCallback(() => {
    clearTimer();
    game.current = new Chess(puzzle.fen);
    sync();
    setStatus("playing");
    setHintShown(false);
  }, [puzzle.fen]);

  /** Play the full solution from the start, move by move. */
  const reveal = useCallback(() => {
    clearTimer();
    game.current = new Chess(puzzle.fen);
    sync();
    setStatus("revealed");
    const step = (i: number) => {
      if (i >= puzzle.solution.length) return;
      timer.current = window.setTimeout(() => {
        game.current.move(puzzle.solution[i]);
        sync();
        step(i + 1);
      }, OPPONENT_DELAY + 150);
    };
    step(0);
  }, [puzzle.fen, puzzle.solution]);

  // Render-time values derive from state (the FEN), never from the ref.
  const view = useMemo(() => new Chess(fen), [fen]);
  const turnColor = view.turn() === "w" ? "white" : "black";
  const lastMove = history.at(-1) ?? null;
  const inCheckSquare = view.inCheck()
    ? (view.board().flat().find((sq) => sq && sq.type === "k" && sq.color === view.turn())?.square ?? null)
    : null;

  const legalTargets = useCallback((from: string): string[] => {
    try {
      return view.moves({ square: from as Square, verbose: true }).map((m): string => m.to);
    } catch {
      return [];
    }
  }, [view]);

  return {
    fen,
    history,
    status,
    hintShown,
    showHint: () => setHintShown(true),
    tryMove,
    reset,
    reveal,
    legalTargets,
    turnColor,
    lastMove,
    inCheckSquare,
    isPlayerTurn: turnColor === puzzle.playerColor && (status === "playing" || status === "wrong" || status === "illegal"),
  };
}
