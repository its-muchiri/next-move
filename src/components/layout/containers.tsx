import { cn } from "@/lib/utils";

type Tone = "cream" | "offwhite" | "pale" | "royal" | "dark";

const toneClass: Record<Tone, string> = {
  cream: "bg-background",
  offwhite: "surface-offwhite",
  pale: "surface-pale",
  royal: "surface-royal",
  dark: "surface-dark",
};

/** Max-width content column with responsive gutters. */
export function MainContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("container-site", className)} {...props} />;
}

/**
 * A full-bleed page band. `tone` switches the semantic colour scope so every
 * nested component (headings, borders, buttons) adapts automatically.
 */
export function SectionContainer({
  tone = "cream",
  spacing = "default",
  className,
  children,
  contained = true,
  ...props
}: React.ComponentProps<"section"> & {
  tone?: Tone;
  spacing?: "default" | "compact" | "none";
  contained?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative",
        toneClass[tone],
        spacing === "default" && "section-y",
        spacing === "compact" && "section-y-sm",
        className,
      )}
      {...props}
    >
      {contained ? <MainContainer>{children}</MainContainer> : children}
    </section>
  );
}
