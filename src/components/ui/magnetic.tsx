"use client";

import { motion } from "motion/react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

/** Wrap a single interactive element to give it a subtle magnetic pull. */
export function Magnetic({
  children,
  className,
  strength,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const { x, y, onPointerMove, onPointerLeave } = useMagnetic(strength);
  return (
    <motion.span
      className={cn("inline-flex", className)}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.span>
  );
}
