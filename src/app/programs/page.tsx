import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { ProgressionPath } from "@/components/sections/programs/progression-path";
import { TierNavigator } from "@/components/sections/programs/tier-navigator";
import { TierDetail } from "@/components/sections/programs/tier-detail";
import { FormatsSection } from "@/components/sections/programs/formats-section";
import { CTASection } from "@/components/sections/cta-section";
import { programTiers, programsPage } from "@/data/programs";
import { ruyLopezLine } from "@/data/notation";

export const metadata: Metadata = {
  title: "Coaching Programs",
  description:
    "Four structured chess coaching tiers from beginner to master track, delivered 1-on-1, in small cohorts or as asynchronous game reviews.",
};

export default function ProgramsPage() {
  const { hero, cta } = programsPage;
  return (
    <PageWrapper route="programs">
      <PageHero align="left" eyebrow={hero.eyebrow} title={hero.title} description={hero.description} notation={ruyLopezLine} />
      <ProgressionPath />
      {/* Wrapper bounds the sticky navigator to the tier sections. */}
      <div>
        <TierNavigator />
        {programTiers.map((tier, i) => (
          <TierDetail key={tier.id} tier={tier} tone={i % 2 === 0 ? "cream" : "pale"} />
        ))}
      </div>
      <FormatsSection />
      <CTASection {...cta} />
    </PageWrapper>
  );
}
