import { toMovePairs } from "@/lib/chess/board";
import type { SanMove } from "@/types/chess";
import { cn } from "@/lib/utils";

type ChessNotationTickerProps = {
  moves: SanMove[];
  /** Opening name, announced to screen readers. */
  label: string;
  /** Seconds per full loop. */
  duration?: number;
  className?: string;
};

/**
 * Seamless notation marquee (pure CSS transform — no JS, no layout work).
 * Two identical copies scroll by -50%. Pauses on hover; static under reduced motion.
 */
export function ChessNotationTicker({ moves, label, duration = 70, className }: ChessNotationTickerProps) {
  const pairs = toMovePairs(moves);
  const sequence = (copy: number) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copy > 0 || undefined}>
      {pairs.map((p) => (
        <li key={`${copy}-${p.number}`} className="notation flex items-baseline gap-2 whitespace-nowrap text-[0.8125rem]">
          <span className="text-ember-400">{p.number}.</span>
          <span className="text-cream-100">{p.white}</span>
          {p.black ? <span className="text-cream-200/60">{p.black}</span> : null}
          <span aria-hidden className="ml-6 inline-block size-1 rotate-45 bg-cream-200/25" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "group relative overflow-hidden border-y border-cream-200/10 py-3.5",
        "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      <p className="sr-only">
        {label}: {pairs.map((p) => `${p.number}. ${p.white}${p.black ? ` ${p.black}` : ""}`).join(", ")}
      </p>
      <div
        aria-hidden
        className="flex w-max animate-ticker group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ "--ticker-duration": `${duration}s` } as React.CSSProperties}
      >
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
