import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { differenceSection } from "@/data/home";

export function DifferenceSection() {
  const { eyebrow, title, description, features } = differenceSection;
  return (
    <SectionContainer tone="cream" aria-labelledby="difference-title">
      <SectionHeading id="difference-title" eyebrow={eyebrow} title={title} description={description} align="center" />
      <StaggerContainer className="mt-16 grid gap-5 md:grid-cols-3">
        {features.map(({ title, description, icon: Icon, linkLabel, href }, i) => (
          <StaggerItem key={title}>
            <Card interactive className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-lg bg-royal-500 text-cream-50">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span aria-hidden className="notation text-xs text-royal-500/40">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-title">{title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
              {href && linkLabel ? (
                <NavigationLink
                  href={href}
                  className="group/link mt-8 inline-flex items-center gap-2 border-t border-border pt-5 text-sm font-semibold text-royal-500"
                >
                  {linkLabel}
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </NavigationLink>
              ) : null}
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
