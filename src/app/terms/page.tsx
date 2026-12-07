import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { LegalDocument } from "@/components/sections/legal-document";
import { termsOfCoaching } from "@/data/legal";

export const metadata: Metadata = { title: termsOfCoaching.title, description: "Booking, payment, rescheduling and package terms for Next Move chess coaching." };

export default function Page() {
  return (
    <PageWrapper route="terms">
      <PageHero eyebrow="Legal & trust" title={termsOfCoaching.title} description={termsOfCoaching.intro} />
      <LegalDocument doc={termsOfCoaching} />
    </PageWrapper>
  );
}
