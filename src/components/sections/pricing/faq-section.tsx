import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/animation/reveal";
import { pricingPage } from "@/data/pricing";

export function FaqSection() {
  const { eyebrow, title, items } = pricingPage.faq;
  return (
    <SectionContainer tone="cream" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={eyebrow} title={title} />
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion items={items} />
        </Reveal>
      </div>
    </SectionContainer>
  );
}
