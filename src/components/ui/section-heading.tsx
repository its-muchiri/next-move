import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  /** Optional right-aligned slot (left-aligned headings only), e.g. a note or link. */
  aside?: React.ReactNode;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", as = "h2", className, aside, id }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow ? (
          <Reveal variant="fadeIn">
            <p className={cn("eyebrow flex items-center gap-3 text-royal-500 [.surface-royal_&]:text-cream-200 [.surface-dark_&]:text-cream-200", centered && "justify-center")}>
              <span aria-hidden className="h-px w-6 bg-ember-500" />
              {eyebrow}
              {centered ? <span aria-hidden className="h-px w-6 bg-ember-500" /> : null}
            </p>
          </Reveal>
        ) : null}
        <TextReveal id={id} as={as} text={title} className="mt-4 text-headline-lg" />
        {description ? (
          <Reveal delay={0.15}>
            <p className="mt-5 text-body-lg text-muted-foreground">{description}</p>
          </Reveal>
        ) : null}
      </div>
      {aside && !centered ? <Reveal delay={0.2}>{aside}</Reveal> : null}
    </div>
  );
}
