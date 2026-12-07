"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { duration, ease } from "@/animations/transitions";
import { inViewOnce } from "@/animations/presets";

/**
 * Clip-path curtain + gentle settle for images (wrap a next/image).
 *
 * The in-view observer sits on the OUTER, unclipped wrapper: Chromium's
 * IntersectionObserver honours the target's own clip-path, so a target that
 * starts at `inset(100%)` never "intersects" and would stay hidden forever.
 * The clip and scale run on inner layers, driven by variant propagation.
 */
export function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("relative isolate overflow-hidden", className)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
    >
      <motion.div
        className="nm-reveal absolute inset-0 bg-inherit"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: duration.hero, ease: ease.inOutQuart } },
        }}
      >
        <motion.div
          className="nm-reveal h-full w-full"
          variants={{
            hidden: { scale: 1.12 },
            visible: { scale: 1, transition: { duration: duration.hero * 1.4, ease: ease.outExpo } },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
