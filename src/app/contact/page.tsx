import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PageHero } from "@/components/hero/page-hero";
import { ContactProvider } from "@/components/contact/contact-provider";
import { MessageSection } from "@/components/sections/contact/message-section";
import { OrganisationsSection } from "@/components/sections/contact/organisations-section";
import { CTASection } from "@/components/sections/cta-section";
import { contactPage } from "@/data/contact";
import { nimzoIndianLine } from "@/data/notation";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about private coaching, school partnerships, workshops and tournament bootcamps.",
};

export default function ContactPage() {
  const { hero, discovery } = contactPage;
  return (
    <PageWrapper route="contact">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} notation={nimzoIndianLine} />
      <ContactProvider>
        <MessageSection />
        <OrganisationsSection />
      </ContactProvider>
      <CTASection title={discovery.title} description={discovery.description} />
    </PageWrapper>
  );
}
