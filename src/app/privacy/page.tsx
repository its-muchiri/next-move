import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { LegalDocument } from "@/components/sections/legal-document";
import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = { title: privacyPolicy.title, description: "What information the Next Move website handles, and why." };

export default function Page() {
  return (
    <PageWrapper route="privacy">
      <PageHero eyebrow="Legal & trust" title={privacyPolicy.title} description={privacyPolicy.intro} />
      <LegalDocument doc={privacyPolicy} />
    </PageWrapper>
  );
}
