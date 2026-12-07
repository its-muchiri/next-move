"use client";

import { useRef } from "react";
import { gsap, registerGsap, useGSAP, mediaConditions } from "@/animations/scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { methodSection } from "@/data/home";

registerGsap();

/**
 * Scroll storytelling (GSAP ScrollTrigger, scrubbed): a rank line draws down
 * the column as each phase of the method activates. No pinning — keeps
 * mobile scroll natural. Reduced motion shows everything fully active.
 */
export function MethodSection() {
  const scope = useRef<HTMLElement>(null);
  const { eyebrow, title, description, steps } = methodSection;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(mediaConditions.motionOk, () => {
        gsap.fromTo(
          "[data-method-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-method-list]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-method-step]").forEach((step) => {
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: "top 72%", toggleActions: "play none none reverse" } })
            .fromTo(step.querySelector("[data-method-dot]"), { scale: 0.4, backgroundColor: "#3d6e9c" }, { scale: 1, backgroundColor: "#e97619", duration: 0.4 })
            .fromTo(step.querySelector("[data-method-body]"), { opacity: 0.35, x: 12 }, { opacity: 1, x: 0, duration: 0.6 }, "<");
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} id="method" className="surface-dark relative section-y" aria-labelledby="method-title">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading id="method-title" eyebrow={eyebrow} title={title} description={description} />
        </div>
        <ol data-method-list className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-border" />
          <span aria-hidden data-method-line className="absolute left-[0.6875rem] top-2 bottom-2 w-px origin-top bg-ember-500" />
          {steps.map((step) => (
            <li key={step.index} data-method-step className="relative grid grid-cols-[1.5rem_1fr] gap-6 pb-14 last:pb-0">
              <span data-method-dot aria-hidden className="relative z-10 mt-1.5 size-[1.375rem] rounded-full border-4 border-graphite-500 bg-ember-500" />
              <div data-method-body>
                <div className="flex items-baseline gap-4">
                  <span className="notation text-sm text-cream-200/50">{step.index}</span>
                  <h3 className="text-headline">{step.title}</h3>
                  <span aria-hidden className="notation ml-auto text-lg text-ember-400">{step.notation}</span>
                </div>
                <p className="mt-3 max-w-md text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
