import { FileWarning } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { Reveal } from "@/components/animation/reveal";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { legalReviewed, legalUpdated, type LegalDoc } from "@/data/legal";
import { routes } from "@/config/routes";

/** Long-form legal page body with a sticky table of contents. */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const updated = new Date(`${legalUpdated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <SectionContainer tone="cream">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-[0.625rem] text-royal-500">On this page</p>
            <ol className="mt-4 space-y-2.5 border-l border-border pl-4 text-sm">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-heading">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="max-w-3xl lg:col-span-8 lg:col-start-5">
          {!legalReviewed ? (
            <Reveal variant="fadeIn">
              <p className="mb-10 flex gap-3 rounded-xl border border-ember-400/50 bg-ember-100/60 p-4 text-sm text-graphite-900">
                <FileWarning aria-hidden className="mt-0.5 size-4 shrink-0 text-ember-600" />
                <span>
                  <strong className="font-semibold">Draft.</strong> This page is being finalised and may change before
                  launch.
                </span>
              </p>
            </Reveal>
          ) : null}
          <p className="notation text-xs text-muted-foreground">Last updated {updated}</p>
          <div className="mt-12 space-y-12">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                <h2 id={`${s.id}-title`} className="font-serif text-headline font-semibold text-heading">
                  {s.title}
                </h2>
                {s.body.map((para) => (
                  <p key={para.slice(0, 32)} className="mt-4 leading-relaxed text-foreground/90">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
            Questions about this page?{" "}
            <NavigationLink href={routes.contact.href} className="font-medium text-royal-600 underline underline-offset-4">
              Contact us
            </NavigationLink>
            .
          </p>
        </article>
      </div>
    </SectionContainer>
  );
}
