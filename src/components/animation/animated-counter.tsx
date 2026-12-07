"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { duration, ease } from "@/animations/transitions";

type AnimatedCounterProps = {
  value: number;
  /** Number of decimals to show. */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Force a sign (+/−) — useful for engine evaluations. */
  signed?: boolean;
  from?: number;
  /** Thousands separators. Off for chess ratings ("2584", never "2,584"). */
  grouping?: boolean;
  className?: string;
};

function format(n: number, decimals: number, signed: boolean, grouping = true) {
  const abs = Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouping,
  });
  if (!signed) return n < 0 ? `−${abs}` : abs;
  return `${n < 0 ? "−" : "+"}${abs}`;
}

/**
 * Counts up once when scrolled into view. The server renders the final value
 * (no-JS and crawlers see real numbers); the reset to `from` happens off-screen.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  signed = false,
  from = 0,
  grouping = true,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const finalText = `${prefix}${format(value, decimals, signed, grouping)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!inView) {
      el.textContent = `${prefix}${format(from, decimals, signed, grouping)}${suffix}`;
      return;
    }
    const controls = animate(from, value, {
      duration: duration.hero * 1.6,
      ease: ease.outExpo,
      onUpdate: (v) => {
        el.textContent = `${prefix}${format(v, decimals, signed, grouping)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, from, decimals, prefix, suffix, signed, grouping]);

  return (
    <span ref={ref} className={className}>
      {finalText}
    </span>
  );
}
