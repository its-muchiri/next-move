import { Check } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { coachingFormats, programsPage } from "@/data/programs";

export function FormatsSection() {
  const { eyebrow, title, description } = programsPage.formats;
  return (
    <SectionContainer tone="offwhite" aria-labelledby="formats-title">
      <SectionHeading id="formats-title" eyebrow={eyebrow} title={title} description={description} align="center" />
      <StaggerContainer className="mt-16 grid gap-5 lg:grid-cols-3">
        {coachingFormats.map(({ id, name, icon: Icon, description, includes, bestFor, cta }) => (
          <StaggerItem key={id} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <span className="flex size-12 items-center justify-center rounded-lg bg-accent-surface text-royal-500">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-7 text-title">{name}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
              <ul className="mt-6 space-y-3">
                {includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-foreground">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ember-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex-1">
                <div className="rounded-lg border border-border bg-cream-50 p-4">
                  <p className="eyebrow text-[0.625rem] text-royal-500">Best for</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{bestFor}</p>
                </div>
              </div>
              <ButtonLink href={cta.href} variant="outline" withArrow className="mt-7 w-full">
                {cta.label}
              </ButtonLink>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
