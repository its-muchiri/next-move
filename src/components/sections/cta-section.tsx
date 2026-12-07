import { ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";
import { HeroBackdrop } from "@/components/hero/hero-backdrop";
import { siteConfig } from "@/config/site";

type CTASectionProps = {
  title: string;
  description?: string;
  action?: { label: string; href: string };
  note?: string;
};

/** Blue closing call-to-action shared by every page. */
export function CTASection({ title, description, action = siteConfig.primaryCta, note }: CTASectionProps) {
  return (
    <section className="surface-royal relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="container-site section-y flex flex-col items-center text-center">
        <TextReveal as="h2" text={title} className="max-w-3xl text-headline-lg" />
        {description ? (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{description}</p>
          </Reveal>
        ) : null}
        <Reveal delay={0.3} className="mt-10">
          <ButtonLink href={action.href} size="lg" withArrow magnetic>
            {action.label}
          </ButtonLink>
        </Reveal>
        {note ? (
          <Reveal delay={0.4} variant="fadeIn">
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck aria-hidden className="size-4" />
              {note}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
