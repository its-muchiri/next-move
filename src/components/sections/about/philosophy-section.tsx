import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { aboutPage } from "@/data/about";
import { StrikeThrough } from "./strike-through";

export function PhilosophySection() {
  const { eyebrow, title, description, principles } = aboutPage.philosophy;
  return (
    <SectionContainer tone="offwhite" aria-labelledby="philosophy-title">
      <SectionHeading id="philosophy-title" eyebrow={eyebrow} title={title} description={description} align="center" />
      <StaggerContainer className="mt-16 grid gap-5 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, over, description, focus }, i) => (
          <StaggerItem key={title} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-lg bg-accent-surface text-royal-500">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span aria-hidden className="notation text-xs text-royal-500/40">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-7 text-title">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                over <StrikeThrough delay={0.5 + i * 0.15}>{over}</StrikeThrough>
              </p>
              <p className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
              <p className="eyebrow mt-7 border-t border-border pt-5 text-[0.625rem] text-royal-500">Focus · {focus}</p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
