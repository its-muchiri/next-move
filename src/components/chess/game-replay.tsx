"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Chessboard } from "react-chessboard";
import { Chess, type Move } from "chess.js";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { famousGames, type FamousGame } from "@/data/famous-games";
import { duration, ease, replay } from "@/animations/transitions";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const LIGHT = "var(--color-cream-100)";
const DARK = "var(--color-royal-400)";
const LAST_MOVE = "color-mix(in oklab, var(--color-ember-400) 50%, transparent)";
const VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

type Frame = { fen: string; move: Move | null; material: number; mate: boolean };

/** Every position from `startPly` to the end of the game, computed once per game. */
function buildFrames(game: FamousGame): Frame[] {
  const chess = new Chess();
  const frames: Frame[] = [];
  const material = () =>
    chess
      .board()
      .flat()
      .reduce((sum, sq) => (sq ? sum + (sq.color === "w" ? 1 : -1) * VALUES[sq.type] : sum), 0);
  game.moves.forEach((san, i) => {
    if (i === game.startPly) frames.push({ fen: chess.fen(), move: null, material: material(), mate: false });
    const move = chess.move(san);
    if (i >= game.startPly) frames.push({ fen: chess.fen(), move, material: material(), mate: chess.isCheckmate() });
  });
  return frames;
}

const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};
const usePageVisible = () =>
  useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => false);

/**
 * Homepage hero: replays the finishes of famous games (src/data/famous-games.ts).
 * Auto-advances only while in view, the tab is visible, and the visitor hasn't
 * paused. Reduced motion shows each game's final position without autoplay.
 */
export function GameReplay({ className }: { className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const visible = usePageVisible();
  const reduce = usePrefersReducedMotion();
  const [gameIndex, setGameIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const game = famousGames[gameIndex];
  const frames = useMemo(() => buildFrames(game), [game]);
  const lastIndex = frames.length - 1;
  const index = reduce ? lastIndex : Math.min(step, lastIndex);
  const frame = frames[index];
  const playing = !reduce && !paused && inView && visible;

  const goTo = (next: number) => {
    setGameIndex((next + famousGames.length) % famousGames.length);
    setStep(0);
  };

  useEffect(() => {
    if (!playing) return;
    const atEnd = step >= lastIndex;
    const delay = step === 0 ? replay.firstDelay : atEnd ? replay.hold : replay.step;
    const t = window.setTimeout(() => {
      if (atEnd) {
        setGameIndex((g) => (g + 1) % famousGames.length);
        setStep(0);
      } else {
        setStep((s) => s + 1);
      }
    }, delay * 1000);
    return () => window.clearTimeout(t);
  }, [playing, step, lastIndex]);

  const squareStyles: Record<string, React.CSSProperties> = {};
  if (frame.move) {
    squareStyles[frame.move.from] = { background: LAST_MOVE };
    squareStyles[frame.move.to] = { background: LAST_MOVE };
  }

  const ply = game.startPly + index - 1; // index of the last move played
  const moveLabel = frame.move
    ? `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? "." : "…"} ${frame.move.san}`
    : `Move ${Math.floor(game.startPly / 2) + 1}`;
  const share = Math.min(0.92, Math.max(0.08, 0.5 + frame.material / 40));
  const materialLabel = frame.material === 0 ? "=" : `${frame.material > 0 ? "+" : "−"}${Math.abs(frame.material)}`;

  return (
    <figure
      ref={ref}
      aria-label={`Replay of ${game.nickname}: ${game.white} vs ${game.black}, ${game.event} ${game.year}`}
      className={cn("relative w-full rounded-2xl bg-royal-900 p-3 shadow-board sm:p-4", className)}
    >
      <figcaption className="flex items-baseline justify-between gap-3 px-1 pb-3">
        <span className="eyebrow truncate text-[0.625rem] text-cream-200/70">{game.nickname}</span>
        <span className="notation shrink-0 text-[0.6875rem] text-cream-200/55">
          {game.event} {game.year}
        </span>
        <span className="sr-only">
          {game.white} (White) vs {game.black} (Black). {game.finish}
        </span>
      </figcaption>

      <div aria-hidden className="flex gap-2.5 sm:gap-3">
        {/* Material balance (White's share from the bottom). Computed from the position, not an engine. */}
        <div className="relative w-2 overflow-hidden rounded-full bg-royal-700 sm:w-2.5" title="Material balance">
          <motion.div
            className="absolute inset-x-0 bottom-0 rounded-full bg-cream-50"
            initial={false}
            animate={{ height: `${share * 100}%` }}
            transition={{ duration: duration.slow, ease: ease.outExpo }}
          />
          <div className="absolute inset-x-0 top-1/2 h-px bg-ember-500" />
        </div>

        <div className="relative flex-1 overflow-hidden rounded-lg">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={game.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: duration.base, ease: ease.outQuart } }}
              exit={{ opacity: 0, transition: { duration: duration.fast } }}
            >
              <Chessboard
                options={{
                  id: `hero-${game.id}`,
                  position: frame.fen,
                  allowDragging: false,
                  allowDrawingArrows: false,
                  showAnimations: !reduce,
                  animationDurationInMs: replay.pieceMove * 1000,
                  squareStyles,
                  lightSquareStyle: { backgroundColor: LIGHT },
                  darkSquareStyle: { backgroundColor: DARK },
                  lightSquareNotationStyle: { color: "var(--color-royal-500)", fontFamily: "var(--font-mono)", fontSize: 10 },
                  darkSquareNotationStyle: { color: "var(--color-cream-100)", fontFamily: "var(--font-mono)", fontSize: 10 },
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
        <div aria-hidden className="min-w-0 flex-1">
          <p className="notation truncate text-xs text-cream-50">
            {moveLabel}
            {frame.mate ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.outExpo } }}
                className="ml-2 inline-block rounded bg-ember-500 px-1.5 py-px text-[0.625rem] font-bold uppercase tracking-wide text-royal-900"
              >
                Checkmate
              </motion.span>
            ) : (
              <span className="ml-2 text-cream-200/50">
                material <span className="text-ember-400">{materialLabel}</span>
              </span>
            )}
          </p>
          <p className="truncate text-[0.6875rem] text-cream-200/55">
            {game.white} – {game.black}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <ReplayButton label="Previous game" onClick={() => goTo(gameIndex - 1)}>
            <ChevronLeft className="size-4" />
          </ReplayButton>
          {!reduce ? (
            <ReplayButton label={paused ? "Play replay" : "Pause replay"} onClick={() => setPaused((p) => !p)}>
              {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            </ReplayButton>
          ) : null}
          <ReplayButton label="Next game" onClick={() => goTo(gameIndex + 1)}>
            <ChevronRight className="size-4" />
          </ReplayButton>
        </div>
      </div>
    </figure>
  );
}

function ReplayButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex size-8 items-center justify-center rounded-md text-cream-200/80 transition-colors hover:bg-white/10 hover:text-cream-50"
    >
      <span aria-hidden>{children}</span>
    </button>
  );
}
