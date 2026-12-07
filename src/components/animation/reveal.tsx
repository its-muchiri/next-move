"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { variants, type RevealVariant } from "@/animations/variants";
import { inViewOnce } from "@/animations/presets";

type RevealProps = {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  /** Animate on mount instead of when scrolled into view (above-the-fold). */
  onMount?: boolean;
  as?: "div" | "section" | "li" | "article" | "span";
};

/** Single element entrance. Content is server-rendered visible to crawlers; Motion sets the start state on hydration. */
export function Reveal({
  children,
  variant = "fadeUp",
  delay = 0,
  className,
  onMount = false,
  as = "div",
}: RevealProps) {
  const Component = motion[as];
  const trigger = onMount ? { animate: "visible" } : { whileInView: "visible", viewport: inViewOnce };
  return (
    <Component
      className={cn("nm-reveal", className)}
      variants={variants[variant]}
      initial="hidden"
      {...trigger}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Component>
  );
}
