/**
 * Motion primitives — durations, easings and springs shared by Motion (React)
 * and GSAP. CSS equivalents live in globals.css (--ease-*). Change values here,
 * never inline in components.
 */
import type { Transition } from "motion/react";

export const duration = {
  instant: 0.12,
  fast: 0.24,
  base: 0.5,
  slow: 0.8,
  hero: 1.1,
} as const;

/** Homepage game replay pacing (seconds). */
export const replay = {
  /** Before the first move, once the board is in view. */
  firstDelay: 1.4,
  /** Between moves. */
  step: 1.25,
  /** Holding the final (mating) position before the next game. */
  hold: 3.8,
  /** Piece slide on the board. */
  pieceMove: 0.38,
} as const;

/** Cubic-bezier tuples for Motion. */
export const ease = {
  /** Default entrance: confident, decelerating. */
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
  /** Exits are quicker and accelerate away. */
  in: [0.5, 0, 0.75, 0],
} as const satisfies Record<string, [number, number, number, number]>;

/** GSAP ease names matching the tuples above. */
export const gsapEase = {
  outExpo: "expo.out",
  outQuart: "power4.out",
  inOutQuart: "power4.inOut",
  in: "power2.in",
} as const;

export const stagger = {
  /** Words in a heading. */
  words: 0.06,
  /** Lines in a heading. */
  lines: 0.1,
  /** Characters (use sparingly, short strings only). */
  chars: 0.025,
  /** Cards / list items. */
  items: 0.08,
} as const;

/** Distances in px; reduced on small screens via CSS-independent logic. */
export const distance = {
  sm: 12,
  md: 24,
  lg: 48,
} as const;

export const spring = {
  /** UI feedback: buttons, toggles. */
  snappy: { type: "spring", stiffness: 520, damping: 34, mass: 0.6 },
  /** Layout: indicators, accordions, tabs. */
  smooth: { type: "spring", stiffness: 300, damping: 32, mass: 0.9 },
  /** Magnetic pull — soft, slightly lagging. */
  magnetic: { type: "spring", stiffness: 180, damping: 18, mass: 0.5 },
} as const satisfies Record<string, Transition>;

export const transition = {
  enter: { duration: duration.slow, ease: ease.outExpo },
  enterFast: { duration: duration.base, ease: ease.outExpo },
  exit: { duration: duration.fast, ease: ease.in },
  hover: { duration: duration.fast, ease: ease.outQuart },
} as const satisfies Record<string, Transition>;
