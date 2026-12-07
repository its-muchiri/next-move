"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { useContact } from "@/components/contact/contact-provider";
import { contactPage } from "@/data/contact";

export function OrganisationsSection() {
  const { startInquiry } = useContact();
  const o = contactPage.organisations;
  return (
    <SectionContainer tone="pale" aria-labelledby="orgs-title">
      <SectionHeading id="orgs-title" eyebrow={o.eyebrow} title={o.title} description={o.description} align="center" />
      <StaggerContainer as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
        {o.items.map((item) => (
          <StaggerItem as="li" key={item.interest} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <span className="flex size-12 items-center justify-center rounded-xl bg-royal-500 text-cream-50">
                <item.icon aria-hidden className="size-5" />
              </span>
              <p className="eyebrow mt-6 text-[0.625rem] text-royal-500">{item.tag}</p>
              <h3 className="mt-2 font-serif text-title font-semibold text-heading">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <button
                type="button"
                onClick={() => startInquiry(item.interest)}
                className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-royal-600 underline-offset-4 hover:underline"
              >
                {item.cta}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
