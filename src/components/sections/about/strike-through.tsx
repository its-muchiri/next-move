"use client";

import { motion } from "motion/react";
import { inViewOnce } from "@/animations/presets";
import { duration, ease } from "@/animations/transitions";

/** Text that gets crossed out on view, like a refuted move on a scoresheet. */
export function StrikeThrough({ children, delay = 0.4 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      <del className="no-underline">{children}</del>
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-[1.5px] origin-left bg-ember-500"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={inViewOnce}
        transition={{ duration: duration.base, ease: ease.inOutQuart, delay }}
      />
    </span>
  );
}
