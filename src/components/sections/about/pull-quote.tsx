import { TextReveal } from "@/components/animation/text-reveal";
import { Reveal } from "@/components/animation/reveal";
import { aboutPage, coach } from "@/data/about";

export function PullQuote() {
  return (
    <section className="surface-pale section-y" aria-label="Coaching philosophy quote">
      <figure className="container-site flex max-w-4xl flex-col items-center text-center">
        <span aria-hidden className="font-serif text-7xl leading-none text-ember-500">“</span>
        <blockquote>
          <TextReveal as="p" text={aboutPage.quote.text} className="font-serif text-quote font-medium italic text-heading" />
        </blockquote>
        <Reveal variant="fadeIn" delay={0.3}>
          <figcaption className="eyebrow mt-10 flex items-center gap-3 text-royal-500">
            <span aria-hidden className="h-px w-8 bg-ember-500" />
            {coach.shortTitle} {coach.name}, founder of Next Move
          </figcaption>
        </Reveal>
      </figure>
    </section>
  );
}
