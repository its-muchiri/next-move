"use client";

import { motion } from "motion/react";
import { spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";

/**
 * Shared-layout underline that glides between nav items. Render it inside the
 * active item only; Motion animates it between positions via `layoutId`.
 */
export function ActiveNavigationIndicator({ id = "nav-indicator", className }: { id?: string; className?: string }) {
  return (
    <motion.span
      layoutId={id}
      aria-hidden
      className={cn("absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-ember-500", className)}
      transition={spring.smooth}
    />
  );
}
