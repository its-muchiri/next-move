/**
 * GSAP + ScrollTrigger helpers. GSAP owns timelines, scrubbed scroll
 * storytelling and parallax; Motion owns component-level UI motion.
 *
 * Always call these inside `useGSAP(() => …, { scope })` so every tween and
 * ScrollTrigger is reverted automatically on unmount (and when Next.js hides a
 * route with <Activity>).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 0.8 });
  registered = true;
}

/** Breakpoint/motion conditions for gsap.matchMedia(). */
export const mediaConditions = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
} as const;

type ParallaxOptions = {
  /** Total travel in yPercent across the trigger's scroll range. */
  amount?: number;
  trigger?: Element | null;
};

/** Subtle scroll-linked drift. Desktop + motion-ok only. */
export function createParallax(target: gsap.TweenTarget, { amount = 12, trigger }: ParallaxOptions = {}) {
  const mm = gsap.matchMedia();
  mm.add(`${mediaConditions.motionOk} and ${mediaConditions.desktop}`, () => {
    gsap.fromTo(
      target,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: {
          trigger: (trigger ?? (target as Element)) as Element,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
  return mm;
}

/** Refresh ScrollTrigger once fonts/images settle (avoids stale start/end). */
export function refreshOnLoad() {
  if (typeof window === "undefined") return () => {};
  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState === "complete") requestAnimationFrame(refresh);
  else window.addEventListener("load", refresh, { once: true });
  document.fonts?.ready.then(refresh).catch(() => {});
  return () => window.removeEventListener("load", refresh);
}

export { gsap, ScrollTrigger, useGSAP };
