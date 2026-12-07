import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";
import { ChessNotationTicker } from "./chess-notation-ticker";
import { HeroBackdrop } from "./hero-backdrop";
import type { SanMove } from "@/types/chess";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  notation?: { label: string; moves: SanMove[] };
  children?: React.ReactNode;
  align?: "center" | "left";
};

/** Blue editorial hero used by every inner page. */
export function PageHero({ eyebrow, title, description, notation, children, align = "center" }: PageHeroProps) {
  const left = align === "left";
  return (
    <section className="surface-royal relative isolate overflow-hidden">
      <HeroBackdrop />
      <div
        className={cn(
          "container-site flex flex-col pb-16 pt-20 md:pb-20 md:pt-28",
          left ? "items-start text-left" : "items-center text-center",
        )}
      >
        <Reveal onMount variant="fadeIn">
          <Badge dot>{eyebrow}</Badge>
        </Reveal>
        <TextReveal as="h1" text={title} onMount delay={0.1} className="mt-6 max-w-4xl text-headline-lg md:text-display" />
        {description ? (
          <Reveal onMount delay={0.35}>
            <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{description}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
      {notation ? <ChessNotationTicker label={notation.label} moves={notation.moves} /> : null}
    </section>
  );
}
