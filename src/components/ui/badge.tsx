import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "eyebrow inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6875rem] leading-none",
  {
    variants: {
      variant: {
        /** Default: adapts to light or dark surface via semantic tokens. */
        outline: "border border-border-strong text-heading",
        subtle: "bg-accent-surface text-royal-600",
        accent: "bg-primary text-primary-foreground",
        royal: "bg-royal-500 text-cream-50",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export function Badge({
  className,
  variant,
  dot = false,
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { dot?: boolean }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-ember-500" /> : null}
      {children}
    </span>
  );
}
