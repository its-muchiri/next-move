import { PageWrapper } from "@/components/layout/page-wrapper";
import { HomeHero } from "@/components/hero/home-hero";
import { DifferenceSection } from "@/components/sections/home/difference-section";
import { TiersSection } from "@/components/sections/home/tiers-section";
import { MethodSection } from "@/components/sections/home/method-section";
import { ProofSection } from "@/components/sections/home/proof-section";
import { CTASection } from "@/components/sections/cta-section";
import { homeCta } from "@/data/home";

export default function HomePage() {
  return (
    <PageWrapper route="home">
      <HomeHero />
      <DifferenceSection />
      <TiersSection />
      <MethodSection />
      <ProofSection />
      <CTASection title={homeCta.title} description={homeCta.description} note={homeCta.note} />
    </PageWrapper>
  );
}
