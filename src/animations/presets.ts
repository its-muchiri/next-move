/**
 * Interaction presets — hover / press / magnetic behaviour. Components import
 * these instead of declaring ad-hoc numbers.
 */
import { spring, transition } from "./transitions";

/** Button press: small, fast, springy. Hover is handled in CSS (cheaper). */
export const pressable = {
  whileTap: { scale: 0.97 },
  transition: spring.snappy,
} as const;

/** Card lift on hover (for Motion-driven cards; CSS cards use .card-lift). */
export const liftable = {
  whileHover: { y: -4 },
  transition: transition.hover,
} as const;

/** Magnetic pull settings for <Magnetic>. strength = fraction of offset applied. */
export const magnetic = {
  strength: 0.28,
  /** Max travel in px so large buttons never drift far from their slot. */
  maxOffset: 10,
  spring: spring.magnetic,
} as const;

/** Viewport config for scroll-triggered Motion reveals. */
export const inViewOnce = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -8% 0px",
} as const;
