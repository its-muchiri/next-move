import { BadgeCheck } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { StatCounter } from "@/components/ui/stat-counter";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { Reveal } from "@/components/animation/reveal";
import { featuredTestimonial, proofStats, trustMarks } from "@/data/home";

/** PLACEHOLDER figures and testimonial — see src/data/home.ts. */
export function ProofSection() {
  return (
    <SectionContainer tone="cream" aria-label="Student results">
      <Reveal variant="scaleIn">
        <TestimonialCard testimonial={featuredTestimonial} />
      </Reveal>
      <StaggerContainer className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {proofStats.map((stat) => (
          <StaggerItem key={stat.label}>
            <StatCounter stat={stat} />
          </StaggerItem>
        ))}
      </StaggerContainer>
      <Reveal variant="fadeIn" className="mt-16">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-y border-border py-6">
          {trustMarks.map((mark) => (
            <li key={mark} className="eyebrow flex items-center gap-2 text-[0.6875rem] text-royal-500">
              <BadgeCheck aria-hidden className="size-4 text-ember-500" />
              {mark}
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionContainer>
  );
}
