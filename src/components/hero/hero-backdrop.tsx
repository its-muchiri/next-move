"use client";

import { useRef } from "react";
import { gsap, registerGsap, useGSAP, mediaConditions } from "@/animations/scroll";

registerGsap();

/**
 * Hero texture: faint dot grid + a large board pattern that drifts on scroll
 * (GSAP ScrollTrigger, desktop + motion-ok only). Purely decorative.
 */
export function HeroBackdrop() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${mediaConditions.motionOk} and ${mediaConditions.desktop}`, () => {
        gsap.to("[data-board-pattern]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-dots absolute inset-0 text-cream-200/[0.07]" />
      <div
        data-board-pattern
        className="bg-board absolute -right-40 -top-24 h-[140%] w-[70%] text-cream-200/[0.035] [mask-image:radial-gradient(closest-side,#000,transparent)]"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-royal-600/60 to-transparent" />
    </div>
  );
}
