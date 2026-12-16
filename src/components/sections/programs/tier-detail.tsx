import { ArrowRight, Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/animation/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { TextReveal } from "@/components/animation/text-reveal";
import type { ProgramTierDetail } from "@/data/programs";
import { cn } from "@/lib/utils";

/** One tier deep-dive. Anchored by tier id (#starter …) for deep links from home. */
export function TierDetail({ tier, tone }: { tier: ProgramTierDetail; tone: "cream" | "pale" }) {
  return (
    <section
      id={tier.id}
      aria-labelledby={`${tier.id}-title`}
      className={cn("section-y-sm scroll-mt-14", tone === "pale" ? "surface-pale" : "bg-background")}
    >
      <div className="container-site">
        <div
          className={cn(
            "relative grid gap-10 rounded-2xl border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14",
            tier.featured ? "border-ember-500/70 shadow-lift ring-1 ring-ember-500/30" : "border-border",
          )}
        >
          {tier.featured ? (
            <Badge variant="accent" className="absolute -top-3 right-6 sm:right-10">
              Most popular
            </Badge>
          ) : null}

          {/* Left: identity, audience, outcome */}
          <div className="lg:col-span-5">
            <Reveal variant="fadeIn" className="flex flex-wrap items-center gap-3">
              <Badge variant="royal">{tier.tier}</Badge>
              <span className="notation text-sm text-ember-600">{tier.rating} Elo</span>
              <span className="eyebrow text-[0.625rem] text-muted-foreground">· {tier.stage}</span>
            </Reveal>
            <TextReveal id={`${tier.id}-title`} as="h2" text={tier.name} className="mt-5 text-headline-lg" />

            <div className="mt-8 space-y-4">
              <Reveal delay={0.1} className="rounded-xl bg-accent-surface p-5">
                <p className="eyebrow flex items-center gap-2 text-[0.625rem] text-royal-600">
                  <Users aria-hidden className="size-3.5" /> Who it&apos;s for
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground">{tier.whoFor}</p>
              </Reveal>
              <Reveal delay={0.2} className="rounded-xl bg-ember-100/70 p-5">
                <p className="eyebrow flex items-center gap-2 text-[0.625rem] text-ember-600">
                  <Target aria-hidden className="size-3.5" /> Target outcome
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground">{tier.outcome}</p>
              </Reveal>
            </div>
          </div>

          {/* Right: curriculum */}
          <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-12">
            <Reveal variant="fadeIn">
              <h3 className="eyebrow font-sans text-royal-500">What you&apos;ll learn &amp; execute</h3>
            </Reveal>
            <StaggerContainer as="ol" className="mt-6 divide-y divide-border">
              {tier.curriculum.map((item, i) => (
                <StaggerItem as="li" key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5 first:pt-0">
                  <span aria-hidden className="notation pt-0.5 text-sm text-ember-600">
                    {tier.index}.{i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-heading">{item.title}</p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <Reveal delay={0.15} className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
              <ButtonLink href={tier.cta.href} variant={tier.featured ? "primary" : "secondary"} withArrow>
                {tier.cta.label}
                {tier.cta.href.startsWith("https://wa.me/") ? (
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                ) : null}
              </ButtonLink>
              <p className="notation flex items-center gap-2 text-xs text-muted-foreground">
                <ArrowRight aria-hidden className="size-3 text-ember-500" />
                {tier.note}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
