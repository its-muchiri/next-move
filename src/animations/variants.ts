/**
 * Motion variants. Every variant uses `hidden` / `visible` so they compose with
 * <StaggerContainer>. Only transform, opacity and clip-path are animated.
 */
import type { Variants } from "motion/react";
import { distance, ease, duration, stagger, transition } from "./transitions";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance.md },
  visible: { opacity: 1, y: 0, transition: transition.enter },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.slow, ease: ease.outQuart } },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: distance.lg },
  visible: { opacity: 1, x: 0, transition: transition.enter },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -distance.lg },
  visible: { opacity: 1, x: 0, transition: transition.enter },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: transition.enter },
};

/** Content rises out of an invisible mask (pair with overflow-hidden parent). */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: duration.slow, ease: ease.outExpo } },
};

/** Clip-path reveal from bottom edge — for images and panels. */
export const clipReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: duration.hero, ease: ease.inOutQuart },
  },
};

/** Parent that staggers its children (children must use hidden/visible). */
export function staggerContainer(gap: number = stagger.items, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: gap, delayChildren } },
  };
}

/** SVG path draw (pathLength). */
export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: duration.hero, ease: ease.inOutQuart },
  },
};

export const variants = {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  scaleIn,
  maskUp,
  clipReveal,
} as const;

export type RevealVariant = keyof typeof variants;
