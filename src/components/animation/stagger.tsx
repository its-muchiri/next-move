"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { staggerContainer, variants, type RevealVariant } from "@/animations/variants";
import { inViewOnce } from "@/animations/presets";
import { stagger as staggerTokens } from "@/animations/transitions";

type StaggerContainerProps = {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  onMount?: boolean;
  as?: "div" | "ul" | "ol" | "section";
};

export function StaggerContainer({
  children,
  className,
  gap = staggerTokens.items,
  delay = 0,
  onMount = false,
  as = "div",
}: StaggerContainerProps) {
  const Component = motion[as];
  const trigger = onMount ? { animate: "visible" } : { whileInView: "visible", viewport: inViewOnce };
  return (
    <Component className={className} variants={staggerContainer(gap, delay)} initial="hidden" {...trigger}>
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  as?: "div" | "li" | "article";
};

export function StaggerItem({ children, className, variant = "fadeUp", as = "div" }: StaggerItemProps) {
  const Component = motion[as];
  return (
    <Component className={cn("nm-reveal", className)} variants={variants[variant]}>
      {children}
    </Component>
  );
}
