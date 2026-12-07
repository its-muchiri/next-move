import { Check, Mail } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animation/reveal";
import { EmailCaptureForm } from "@/components/forms/newsletter-form";
import { resourcesPage } from "@/data/resources";

export function DigestSection() {
  const d = resourcesPage.digest;
  return (
    <SectionContainer tone="cream" aria-labelledby="digest-title">
      <Reveal className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-8 shadow-lift sm:p-12">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Mail aria-hidden className="mb-5 size-7 text-royal-500" />
            <SectionHeading id="digest-title" eyebrow={d.eyebrow} title={d.title} description={d.description} />
          </div>
          <div>
            <EmailCaptureForm list="digest" tone="light" size="lg" submitLabel="Subscribe" idleNote="Weekly on Thursdays." />
            <ul className="mt-4 space-y-2">
              {d.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check aria-hidden className="size-4 text-royal-500" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
