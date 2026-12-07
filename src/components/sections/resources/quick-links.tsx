import { ArrowDown } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { resourcesPage } from "@/data/resources";

export function QuickLinks() {
  return (
    <SectionContainer tone="cream" spacing="compact" aria-label="Jump to a resource">
      <StaggerContainer as="ul" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {resourcesPage.quickLinks.map(({ label, detail, href, icon: Icon }) => (
          <StaggerItem as="li" key={href}>
            <a
              href={href}
              className="group flex h-full items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-surface text-royal-500 transition-colors group-hover:bg-royal-500 group-hover:text-cream-50">
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-heading">{label}</span>
                <span className="block text-xs text-muted-foreground">{detail}</span>
              </span>
              <ArrowDown aria-hidden className="hidden size-4 text-muted-foreground transition-transform group-hover:translate-y-0.5 sm:block" />
            </a>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
