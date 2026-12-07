import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { PricingProvider } from "@/components/booking/pricing-provider";
import { PackagesSection } from "@/components/sections/pricing/packages-section";
import { BookingSection } from "@/components/sections/pricing/booking-section";
import { FaqSection } from "@/components/sections/pricing/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { pricingPage } from "@/data/pricing";
import { najdorfLine } from "@/data/notation";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Pricing & Booking",
  description: "Transparent chess coaching packages in USD, EUR or GBP, and a simple session request form.",
};

export default function PricingPage() {
  const { hero, cta } = pricingPage;
  return (
    <PageWrapper route="pricing">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} notation={najdorfLine} />
      <PricingProvider>
        <PackagesSection />
        <BookingSection />
      </PricingProvider>
      <FaqSection />
      <CTASection {...cta} action={{ label: "Contact us", href: routes.contact.href }} />
    </PageWrapper>
  );
}
