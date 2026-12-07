import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { Magnetic } from "./magnetic";

export const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-md font-sans font-semibold tracking-[0.01em]",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-(--ease-out-quart)",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_1px_0_rgb(255_255_255/0.25)_inset] hover:bg-primary-hover hover:shadow-ember",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        outline:
          "border border-border-strong bg-transparent text-heading hover:border-heading hover:bg-heading/5",
        ghost: "px-0! text-heading underline-offset-[6px] hover:underline decoration-primary decoration-2",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[0.9375rem]",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonStyleProps = VariantProps<typeof buttonVariants> & {
  /** Trailing arrow that nudges forward on hover. */
  withArrow?: boolean;
  /** Magnetic pointer pull (fine pointers only). Use on hero/CTA buttons. */
  magnetic?: boolean;
};

function Inner({ children, withArrow }: { children: React.ReactNode; withArrow?: boolean }) {
  return (
    <>
      {children}
      {withArrow ? (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-(--ease-out-expo) group-hover/button:translate-x-1"
        />
      ) : null}
    </>
  );
}

export function Button({
  className,
  variant,
  size,
  withArrow,
  magnetic,
  children,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & ButtonStyleProps) {
  const button = (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  );
  return magnetic ? <Magnetic>{button}</Magnetic> : button;
}

export function ButtonLink({
  className,
  variant,
  size,
  withArrow,
  magnetic,
  children,
  href,
  ...props
}: Omit<React.ComponentProps<typeof NavigationLink>, "children"> & ButtonStyleProps & { children: React.ReactNode }) {
  const link = (
    <NavigationLink href={href} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </NavigationLink>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
