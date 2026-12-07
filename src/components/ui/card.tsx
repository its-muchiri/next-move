"use client";

import { useCallback } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const cardVariants = cva("relative rounded-xl border text-card-foreground", {
  variants: {
    variant: {
      default: "border-border bg-card shadow-soft",
      flat: "border-border bg-card",
      featured: "border-primary bg-card shadow-lift ring-1 ring-primary/40",
      ghost: "border-transparent bg-transparent",
    },
    interactive: {
      true: [
        "isolate overflow-hidden transition-[transform,box-shadow,border-color] duration-500 ease-(--ease-out-expo)",
        "hover:-translate-y-1 hover:shadow-lift hover:border-border-strong",
        // Pointer spotlight (position set from JS via --mx/--my, no re-render).
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),rgb(233_118_25/0.10),transparent_60%)]",
        "hover:before:opacity-100",
      ],
      false: "",
    },
    padding: {
      none: "",
      md: "p-6",
      lg: "p-7 md:p-8",
    },
  },
  defaultVariants: { variant: "default", interactive: false, padding: "lg" },
});

type CardProps = React.ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, variant, interactive, padding, onPointerMove, ...props }: CardProps) {
  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (!interactive) return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    [interactive, onPointerMove],
  );
  return (
    <div
      className={cn(cardVariants({ variant, interactive, padding }), className)}
      onPointerMove={handleMove}
      {...props}
    />
  );
}
