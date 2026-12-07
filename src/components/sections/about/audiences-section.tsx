import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { aboutPage } from "@/data/about";

export function AudiencesSection() {
  const { eyebrow, title, description, groups } = aboutPage.audiences;
  return (
    <SectionContainer tone="cream" aria-labelledby="audiences-title">
      <SectionHeading id="audiences-title" eyebrow={eyebrow} title={title} description={description} />
      <StaggerContainer as="ol" className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <StaggerItem as="li" key={g.title} className="group flex flex-col bg-card p-7 transition-colors duration-500 hover:bg-cream-50">
            <span className="notation flex size-9 items-center justify-center rounded-md bg-royal-500 text-xs font-semibold text-cream-50 transition-colors duration-300 group-hover:bg-ember-500 group-hover:text-royal-900">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-title">{g.title}</h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{g.description}</p>
            <p className="eyebrow mt-6 text-[0.625rem] text-royal-500">Focus · {g.focus}</p>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
