import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animation/reveal";
import { BookingWidget } from "@/components/booking/booking-widget";
import { pricingPage } from "@/data/pricing";

export function BookingSection() {
  const { eyebrow, title, description } = pricingPage.booking;
  return (
    <SectionContainer id="booking" tone="offwhite" className="scroll-mt-4" aria-labelledby="booking-title">
      <SectionHeading id="booking-title" eyebrow={eyebrow} title={title} description={description} align="center" />
      <Reveal variant="fadeUp" className="mx-auto mt-14 max-w-5xl">
        <BookingWidget />
      </Reveal>
    </SectionContainer>
  );
}
