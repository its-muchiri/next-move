import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { FounderStory } from "@/components/sections/about/founder-story";
import { PhilosophySection } from "@/components/sections/about/philosophy-section";
import { AudiencesSection } from "@/components/sections/about/audiences-section";
import { PullQuote } from "@/components/sections/about/pull-quote";
import { CTASection } from "@/components/sections/cta-section";
import { aboutPage } from "@/data/about";
import { nimzoIndianLine } from "@/data/notation";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About the Coach",
  description: "The coaching philosophy behind Next Move: calculation discipline, decision frameworks and honest game analysis.",
};

export default function AboutPage() {
  const { hero, cta } = aboutPage;
  return (
    <PageWrapper route="about">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} notation={nimzoIndianLine} />
      <FounderStory />
      <PhilosophySection />
      <AudiencesSection />
      <PullQuote />
      <CTASection
        {...cta}
        action={{ label: "Book a free discovery call", href: siteConfig.primaryCta.href }}
      />
    </PageWrapper>
  );
}
