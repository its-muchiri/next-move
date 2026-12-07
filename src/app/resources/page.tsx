import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { QuickLinks } from "@/components/sections/resources/quick-links";
import { GuideSection } from "@/components/sections/resources/guide-section";
import { PuzzleSection } from "@/components/sections/resources/puzzle-section";
import { VideosSection } from "@/components/sections/resources/videos-section";
import { ArticlesSection } from "@/components/sections/resources/articles-section";
import { DigestSection } from "@/components/sections/resources/digest-section";
import { CTASection } from "@/components/sections/cta-section";
import { resourcesPage } from "@/data/resources";
import { queensGambitLine } from "@/data/notation";

export const metadata: Metadata = {
  title: "Free Chess Resources",
  description: "An interactive puzzle of the week, calculation guides, video lessons and annotated studies for club players.",
};

export default function ResourcesPage() {
  const { hero } = resourcesPage;
  return (
    <PageWrapper route="resources">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} notation={queensGambitLine} />
      <QuickLinks />
      <GuideSection />
      <PuzzleSection />
      <VideosSection />
      <ArticlesSection />
      <DigestSection />
      <CTASection title="Want a plan built around your games?" description="Resources are a start. Coaching is the system." />
    </PageWrapper>
  );
}
