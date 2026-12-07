import { FileDown } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animation/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { EmailCaptureForm } from "@/components/forms/newsletter-form";
import { resourcesPage } from "@/data/resources";

export function GuideSection() {
  const g = resourcesPage.guide;
  return (
    <SectionContainer id="guide" tone="offwhite" className="scroll-mt-14" aria-labelledby="guide-title">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading id="guide-title" eyebrow={g.eyebrow} title={g.title} description={g.description} />
          <StaggerContainer as="ol" className="mt-10 space-y-5">
            {g.steps.map((s, i) => (
              <StaggerItem as="li" key={s.title} className="flex gap-4">
                <span className="notation flex size-8 shrink-0 items-center justify-center rounded-full bg-royal-500 text-xs font-semibold text-cream-50">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-heading">{s.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{s.detail}</span>
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <Reveal variant="scaleIn" className="lg:col-span-5 lg:col-start-8">
          <div className="relative rounded-2xl border border-border bg-card p-7 shadow-lift sm:p-9">
            {/* Guide "cover" */}
            <div className="surface-royal relative isolate mb-8 flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-lg p-6">
              <span aria-hidden className="bg-board pointer-events-none absolute inset-0 text-cream-50/[0.06] [background-size:48px_48px] [mask-image:linear-gradient(135deg,#000,transparent_75%)]" />
              <Badge variant="outline" dot className="self-start">
                {g.status === "coming-soon" ? "Coming soon" : "Free download"}
              </Badge>
              <div>
                <p className="notation text-xs text-cream-200/70">{g.format}</p>
                <p className="mt-1 font-serif text-headline font-semibold text-cream-50">{g.title}</p>
              </div>
              <FileDown aria-hidden className="absolute right-6 top-6 size-6 text-ember-400" />
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Leave your email and we&apos;ll send the guide when it&apos;s published.
            </p>
            <EmailCaptureForm list="blunder-guide" tone="light" size="lg" submitLabel="Get the guide" idleNote="One email with the PDF. No spam." />
          </div>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
