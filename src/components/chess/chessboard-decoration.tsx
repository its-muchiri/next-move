"use client";

import { useId, useRef } from "react";
import { gsap, registerGsap, useGSAP, mediaConditions } from "@/animations/scroll";
import { FILES, RANKS, SQUARES, evalToShare, isLightSquare, squareToCoords } from "@/lib/chess/board";
import type { DemoMove, Evaluation, PlacedPiece, Square } from "@/types/chess";
import { cn } from "@/lib/utils";
import { ChessPiece } from "./chess-piece";

registerGsap();

type ChessboardDecorationProps = {
  position: PlacedPiece[];
  move: DemoMove;
  evaluation: { before: Evaluation; after: Evaluation };
  caption?: string;
  className?: string;
};

const pct = (n: number) => `${n * 12.5}%`;
const center = (sq: Square) => {
  const { col, row } = squareToCoords(sq);
  return { x: col * 100 + 50, y: row * 100 + 50 };
};
const fmtEval = (n: number) => `${n >= 0 ? "+" : "−"}${Math.abs(n).toFixed(2)}`;

/**
 * Animated, decorative hero board (not interactive). Choreography:
 * board reveal → pieces settle → candidate arrow draws → knight's L-move →
 * engine evaluation swings. Reduced motion renders the final state.
 * Interactive boards will use Chessground + chess.js (see docs/ARCHITECTURE.md).
 */
export function ChessboardDecoration({ position, move, evaluation, caption, className }: ChessboardDecorationProps) {
  const scope = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `nm-arrow-mask-${uid}`;
  const headId = `nm-arrow-head-${uid}`;
  const from = center(move.from);
  const to = center(move.to);
  const delta = { cols: (to.x - from.x) / 100, rows: (to.y - from.y) / 100 };
  // Knight path as an "L": long leg first, then the short leg.
  const longFirstVertical = Math.abs(delta.rows) >= Math.abs(delta.cols);
  const corner = longFirstVertical ? { x: from.x, y: to.y } : { x: to.x, y: from.y };
  const arrowPath = `M${from.x} ${from.y} L${corner.x} ${corner.y} L${to.x} ${to.y}`;

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const mm = gsap.matchMedia();
      const final = () => {
        gsap.set(q("[data-moving]"), { xPercent: delta.cols * 100, yPercent: delta.rows * 100 });
        gsap.set(q("[data-highlight]"), { opacity: 1 });
        gsap.set(q("[data-glyph]"), { opacity: 1, scale: 1 });
        gsap.set(q("[data-eval-fill]"), { scaleY: evalToShare(evaluation.after.score) });
        q("[data-eval-text]").forEach((el) => (el.textContent = fmtEval(evaluation.after.score)));
        q("[data-depth]").forEach((el) => (el.textContent = String(evaluation.after.depth)));
      };

      mm.add(mediaConditions.reduced, final);

      mm.add(mediaConditions.motionOk, () => {
        const counter = { score: evaluation.before.score, depth: evaluation.before.depth };
        const writeCounter = () => {
          q("[data-eval-text]").forEach((el) => (el.textContent = fmtEval(counter.score)));
          q("[data-depth]").forEach((el) => (el.textContent = String(Math.round(counter.depth))));
        };
        const tl = gsap.timeline({ delay: 0.35, defaults: { ease: "expo.out" } });

        tl.from(q("[data-square]"), {
          opacity: 0,
          scale: 0.4,
          duration: 0.7,
          stagger: { grid: [8, 8], from: "center", amount: 0.55 },
        })
          .from(q("[data-coord]"), { opacity: 0, duration: 0.5 }, "<0.3")
          .from(q("[data-piece]"), { opacity: 0, y: -14, duration: 0.6, stagger: 0.025 }, "<0.1")
          .from(q("[data-eval]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8 }, "<")
          .fromTo(q("[data-target]"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5 }, "-=0.1")
          .fromTo(
            q("[data-arrow-mask]"),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.8, ease: "power3.inOut" },
            "<0.15",
          )
          // The knight's L: long leg, short leg.
          .to(q("[data-moving]"), {
            ...(longFirstVertical ? { yPercent: delta.rows * 100 } : { xPercent: delta.cols * 100 }),
            duration: 0.45,
            ease: "power3.inOut",
          }, "+=0.25")
          .to(q("[data-moving]"), {
            ...(longFirstVertical ? { xPercent: delta.cols * 100 } : { yPercent: delta.rows * 100 }),
            duration: 0.3,
            ease: "power3.out",
          })
          .to(q("[data-target]"), { opacity: 0, duration: 0.3 }, "<")
          .to(q("[data-arrow]"), { opacity: 0.35, duration: 0.4 }, "<")
          .to(q("[data-highlight]"), { opacity: 1, duration: 0.4 }, "<")
          .fromTo(q("[data-glyph]"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5 }, "<0.1")
          .to(q("[data-eval-fill]"), { scaleY: evalToShare(evaluation.after.score), duration: 1.2 }, "<")
          .to(counter, {
            score: evaluation.after.score,
            depth: evaluation.after.depth,
            duration: 1.2,
            onUpdate: writeCounter,
          }, "<");
      });

      return () => mm.revert();
    },
    { scope },
  );

  const toCoords = squareToCoords(move.to);

  return (
    <div
      ref={scope}
      role="img"
      aria-label={`Chess position: White plays ${move.san}${move.glyph ?? ""}, a thematic knight sacrifice in the ${caption ?? "middlegame"}. The evaluation bar rises from ${fmtEval(evaluation.before.score)} to ${fmtEval(evaluation.after.score)}.`}
      className={cn(
        "relative w-full rounded-2xl bg-royal-900 p-3 shadow-board sm:p-4",
        className,
      )}
    >
      <div aria-hidden className="flex items-center justify-between px-1 pb-3">
        <span className="eyebrow text-[0.625rem] text-cream-200/55">{caption}</span>
        <span className="notation text-[0.6875rem] text-cream-200/55">
          depth <span data-depth>{evaluation.before.depth}</span>
        </span>
      </div>

      <div aria-hidden className="flex gap-2.5 sm:gap-3">
        {/* Evaluation bar: White's share grows from the bottom. */}
        <div data-eval className="relative w-2 overflow-hidden rounded-full bg-royal-700 sm:w-2.5">
          <div
            data-eval-fill
            className="absolute inset-0 origin-bottom rounded-full bg-cream-50"
            style={{ transform: `scaleY(${evalToShare(evaluation.before.score)})` }}
          />
          <div className="absolute inset-x-0 top-1/2 h-px bg-ember-500" />
        </div>

        <div className="relative aspect-square flex-1 overflow-hidden rounded-lg">
          {/* Squares */}
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
            {SQUARES.map((sq) => {
              const light = isLightSquare(sq);
              const { col, row } = squareToCoords(sq);
              return (
                <div
                  key={sq}
                  data-square
                  className={cn("relative", light ? "bg-cream-200" : "bg-royal-400")}
                >
                  {col === 0 ? (
                    <span
                      data-coord
                      className={cn(
                        "notation absolute left-[6%] top-[4%] text-[0.5rem] font-semibold sm:text-[0.625rem]",
                        light ? "text-royal-400" : "text-cream-200",
                      )}
                    >
                      {RANKS[row]}
                    </span>
                  ) : null}
                  {row === 7 ? (
                    <span
                      data-coord
                      className={cn(
                        "notation absolute bottom-[3%] right-[7%] text-[0.5rem] font-semibold sm:text-[0.625rem]",
                        light ? "text-royal-400" : "text-cream-200",
                      )}
                    >
                      {FILES[col]}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Last-move highlights */}
          {[move.from, move.to].map((sq) => {
            const { col, row } = squareToCoords(sq);
            return (
              <div
                key={`hl-${sq}`}
                data-highlight
                className="absolute bg-ember-500/45 opacity-0"
                style={{ left: pct(col), top: pct(row), width: "12.5%", height: "12.5%" }}
              />
            );
          })}

          {/* Target ring */}
          <div
            data-target
            className="absolute flex items-center justify-center"
            style={{ left: pct(toCoords.col), top: pct(toCoords.row), width: "12.5%", height: "12.5%" }}
          >
            <div className="size-[70%] rounded-full border-2 border-ember-500/90" />
          </div>

          {/* Candidate arrow: dashed path revealed through a solid mask. */}
          <svg data-arrow viewBox="0 0 800 800" className="pointer-events-none absolute inset-0 size-full">
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse">
                <path
                  data-arrow-mask
                  d={arrowPath}
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="40"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
              <marker id={headId} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                <path d="M0 0 L10 5 L0 10 z" fill="#E97619" />
              </marker>
            </defs>
            <g mask={`url(#${maskId})`}>
              <path
                d={arrowPath}
                fill="none"
                stroke="#E97619"
                strokeWidth="13"
                strokeDasharray="22 16"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd={`url(#${headId})`}
              />
            </g>
          </svg>

          {/* Pieces */}
          {position.map((p) => {
            const { col, row } = squareToCoords(p.square);
            const moving = p.square === move.from;
            return (
              <div
                key={`${p.color}-${p.role}-${p.square}`}
                data-piece
                {...(moving ? { "data-moving": true } : {})}
                className={cn("absolute flex items-center justify-center", moving && "z-10")}
                style={{ left: pct(col), top: pct(row), width: "12.5%", height: "12.5%" }}
              >
                <ChessPiece role={p.role} color={p.color} />
              </div>
            );
          })}

          {/* Annotation glyph */}
          <div
            data-glyph
            className="absolute z-20 flex items-start justify-end opacity-0"
            style={{ left: pct(toCoords.col), top: pct(toCoords.row), width: "12.5%", height: "12.5%" }}
          >
            <span className="notation -mr-2 -mt-2 rounded-md bg-ember-500 px-1.5 py-0.5 text-[0.625rem] font-bold text-royal-900 shadow-ember sm:text-xs">
              {move.san}
              {move.glyph}
            </span>
          </div>
        </div>
      </div>

      <div aria-hidden className="mt-3 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
        <span className="notation text-xs text-cream-200/70">
          Candidate: <span className="text-cream-50">{move.san}{move.glyph}</span>
        </span>
        <span data-eval-text className="notation text-sm font-semibold text-ember-400">
          {fmtEval(evaluation.before.score)}
        </span>
      </div>
    </div>
  );
}
