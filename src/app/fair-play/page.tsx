import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { LegalDocument } from "@/components/sections/legal-document";
import { fairPlayPolicy } from "@/data/legal";

export const metadata: Metadata = { title: fairPlayPolicy.title, description: "Fair-play principles for every Next Move student and session." };

export default function Page() {
  return (
    <PageWrapper route="fairPlay">
      <PageHero eyebrow="Legal & trust" title={fairPlayPolicy.title} description={fairPlayPolicy.intro} />
      <LegalDocument doc={fairPlayPolicy} />
    </PageWrapper>
  );
}
