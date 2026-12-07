/**
 * Global Motion configuration, consumed by <MotionProvider> in the root layout.
 * `reducedMotion: "user"` makes Motion skip transform/layout animations when the
 * OS asks for reduced motion (opacity still fades).
 */
import type { MotionConfigProps } from "motion/react";
import { transition } from "./transitions";

export const motionConfig = {
  reducedMotion: "user",
  transition: transition.enter,
} satisfies Omit<MotionConfigProps, "children">;
