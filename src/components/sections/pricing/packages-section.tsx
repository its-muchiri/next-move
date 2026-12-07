import { ShieldCheck } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { Reveal } from "@/components/animation/reveal";
import { CurrencyToggle } from "@/components/booking/currency-toggle";
import { PackageCards } from "@/components/booking/package-cards";
import { pricingPage } from "@/data/pricing";

export function PackagesSection() {
  return (
    <SectionContainer tone="cream" aria-label="Coaching packages">
      <Reveal variant="fadeIn" className="flex flex-col items-center gap-4">
        <CurrencyToggle />
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck aria-hidden className="size-4 text-royal-500" />
          {pricingPage.packagesNote}
        </p>
      </Reveal>
      <div className="mt-14 lg:mt-20">
        <PackageCards />
      </div>
    </SectionContainer>
  );
}
