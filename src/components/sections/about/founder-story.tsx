import { SectionContainer } from "@/components/layout/containers";
import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { AnimatedCounter } from "@/components/animation/animated-counter";
import { aboutPage } from "@/data/about";
import { CoachPortrait } from "./coach-portrait";

export function FounderStory() {
  const { eyebrow, headline, paragraphs, credentials } = aboutPage.story;
  return (
    <SectionContainer tone="cream" aria-labelledby="story-title">
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="mx-auto w-full max-w-md lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none">
          <CoachPortrait />
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal variant="fadeIn">
            <p className="eyebrow flex items-center gap-3 text-royal-500">
              <span aria-hidden className="h-px w-6 bg-ember-500" />
              {eyebrow}
            </p>
          </Reveal>
          <TextReveal id="story-title" as="h2" text={headline} className="mt-5 text-headline-lg" />

          <StaggerContainer className="mt-10 space-y-6" gap={0.12}>
            {paragraphs.map((p, i) => (
              <StaggerItem key={i}>
                <p className={i === 0 ? "text-body-lg leading-relaxed text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.25rem] first-letter:leading-[0.85] first-letter:font-semibold first-letter:text-royal-500" : "text-body-lg leading-relaxed text-muted-foreground"}>
                  {p}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <StaggerContainer as="div" className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {credentials.map((c) => (
              <StaggerItem key={c.label} className="bg-card p-5">
                <dl>
                  <dt className="eyebrow text-[0.625rem] text-muted-foreground">{c.label}</dt>
                  <dd className="mt-2 font-serif text-headline font-semibold text-heading tabular-nums">
                    {typeof c.value === "number" ? (
                      <AnimatedCounter value={c.value} prefix={c.prefix} suffix={c.suffix} grouping={c.grouping} />
                    ) : (
                      c.value
                    )}
                  </dd>
                  <dd className="notation mt-1 text-xs text-ember-600">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-royal-600">
                        {c.detail}
                        <span className="sr-only"> (FIDE profile, opens in a new tab)</span>
                      </a>
                    ) : (
                      c.detail
                    )}
                  </dd>
                </dl>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </SectionContainer>
  );
}
