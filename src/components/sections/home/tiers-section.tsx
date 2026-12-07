import { Check } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { routes } from "@/config/routes";
import { tiersSection } from "@/data/home";
import { cn } from "@/lib/utils";

export function TiersSection() {
  const { eyebrow, title, description, note, tiers } = tiersSection;
  return (
    <SectionContainer tone="offwhite" aria-labelledby="tiers-title">
      <SectionHeading
        id="tiers-title"
        eyebrow={eyebrow}
        title={title}
        description={description}
        aside={<p className="notation text-sm text-royal-500">{note}</p>}
      />
      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => (
          <StaggerItem key={tier.id} className="h-full">
            <Card
              interactive
              variant={tier.featured ? "featured" : "default"}
              padding="none"
              className={cn("flex h-full flex-col", tier.featured && "lg:-translate-y-3 lg:hover:-translate-y-4")}
            >
              <div
                className={cn(
                  "flex items-center justify-between rounded-t-[calc(var(--radius-xl)-1px)] px-6 py-3",
                  tier.featured ? "bg-royal-500 text-cream-50" : "bg-royal-900 text-cream-100",
                )}
              >
                <span className="eyebrow text-[0.625rem]">{tier.tier}</span>
                {tier.featured ? <Badge variant="accent" className="px-2 py-1 text-[0.5625rem]">Most popular</Badge> : null}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-title">{tier.name}</h3>
                <p className="notation mt-1 text-sm text-ember-600">{tier.rating} Elo</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-snug text-muted-foreground">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-royal-500" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`${routes.programs.href}#${tier.id}`}
                  variant={tier.featured ? "primary" : "outline"}
                  size="sm"
                  withArrow
                  className="mt-8 self-start"
                  aria-label={`Learn more about the ${tier.name} program`}
                >
                  Learn more
                </ButtonLink>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
