import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";
import { ChessboardDecoration } from "@/components/chess/chessboard-decoration";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { heroContent, heroEvaluation, heroMove, heroPosition } from "@/data/home";
import { najdorfLine } from "@/data/notation";
import { ChessNotationTicker } from "./chess-notation-ticker";
import { HeroBackdrop } from "./hero-backdrop";

export function HomeHero() {
  return (
    <section className="surface-royal relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="container-site grid items-center gap-14 pb-16 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <Reveal onMount variant="fadeIn">
            <Badge dot>{heroContent.eyebrow}</Badge>
          </Reveal>

          <TextReveal
            as="h1"
            onMount
            delay={0.15}
            className="mt-7 text-display font-semibold"
            text={[
              { text: heroContent.titleLines[0] },
              { text: heroContent.titleLines[1], className: "italic font-normal text-cream-50" },
            ]}
          />

          <Reveal onMount delay={0.45}>
            <p className="mt-7 max-w-xl text-body-lg text-muted-foreground">{heroContent.description}</p>
          </Reveal>

          <Reveal onMount delay={0.6} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={siteConfig.primaryCta.href} size="lg" withArrow magnetic>
              {siteConfig.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={routes.programs.href} variant="outline" size="lg">
              Explore programs
            </ButtonLink>
          </Reveal>

          {/* PLACEHOLDER proof line — replace with verified figures before launch. */}
          <Reveal onMount delay={0.75} variant="fadeIn" className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex gap-0.5 text-ember-500" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span>
              Rated <strong className="font-semibold text-cream-50">{heroContent.proof.rating}</strong> by{" "}
              {heroContent.proof.students}
            </span>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[26rem] sm:max-w-[28rem] lg:col-span-5 lg:mr-0">
          <ChessboardDecoration
            position={heroPosition}
            move={heroMove}
            evaluation={heroEvaluation}
            caption="Sicilian Najdorf · Move 13"
          />
        </div>
      </div>
      <ChessNotationTicker label={najdorfLine.label} moves={najdorfLine.moves} />
    </section>
  );
}
