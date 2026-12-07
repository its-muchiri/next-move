import { Play } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { resourcesPage } from "@/data/resources";

/** Previews only — no video is linked until one is published. */
export function VideosSection() {
  const v = resourcesPage.videos;
  return (
    <SectionContainer id="videos" tone="cream" className="scroll-mt-14" aria-labelledby="videos-title">
      <SectionHeading id="videos-title" eyebrow={v.eyebrow} title={v.title} description={v.description} />
      <StaggerContainer as="ul" className="mt-12 grid gap-6 sm:grid-cols-2">
        {v.items.map((item) => (
          <StaggerItem as="li" key={item.id}>
            <article className="group h-full overflow-hidden rounded-xl border border-border bg-card shadow-soft">
              <div className="surface-royal relative isolate flex aspect-video items-center justify-center overflow-hidden">
                <span aria-hidden className="bg-board pointer-events-none absolute inset-0 text-cream-50/[0.06] [background-size:48px_48px] [mask-image:linear-gradient(135deg,#000,transparent_75%)]" />
                <span className="flex size-14 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 ring-1 ring-cream-50/25 transition-transform duration-500 group-hover:scale-110">
                  <Play aria-hidden className="ml-0.5 size-5" />
                </span>
                <span className="notation absolute bottom-3 left-4 text-xs text-cream-200/80">{item.notation}</span>
                <span className="notation absolute bottom-3 right-4 text-xs text-cream-200/80">{item.length}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-[0.625rem] text-royal-500">{item.category}</span>
                  <Badge variant="subtle">Coming soon</Badge>
                </div>
                <h3 className="mt-3 font-serif text-title font-semibold text-heading">{item.title}</h3>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
