"use client";

import { useRef } from "react";
import Image from "next/image";
import { ImageReveal } from "@/components/animation/image-reveal";
import { gsap, registerGsap, useGSAP, mediaConditions } from "@/animations/scroll";
import { coach } from "@/data/about";

registerGsap();

/**
 * Portrait with a clip-path curtain reveal (Motion) and a slow scroll drift
 * inside its frame (GSAP, desktop + motion-ok only). Shows a visible
 * "Sample profile" marker until real coach details are confirmed.
 */
export function CoachPortrait() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${mediaConditions.motionOk} and ${mediaConditions.desktop}`, () => {
        gsap.fromTo(
          "[data-portrait-img]",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <figure ref={scope} className="relative">
      <ImageReveal className="aspect-[4/5] rounded-2xl bg-royal-900 shadow-lift">
        <div data-portrait-img className="relative h-[110%] w-full -translate-y-[5%]">
          <Image
            src={coach.portrait.src}
            alt={coach.portrait.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[50%_30%]"
            priority={false}
          />
        </div>
      </ImageReveal>

      {!coach.verified ? (
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-royal-900/80 px-3 py-1.5 text-[0.625rem] text-cream-100 backdrop-blur-sm">
          Sample profile · not a real coach
        </span>
      ) : null}

      <figcaption className="relative z-10 mx-6 -mt-10 rounded-xl border border-border bg-card p-5 text-center shadow-soft">
        <p className="font-serif text-title font-semibold text-heading">
          {coach.title} {coach.name}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {coach.role} · <span className="notation">{coach.peak}</span>
        </p>
      </figcaption>
    </figure>
  );
}
