"use client";

import { useEffect, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { spring } from "@/animations/transitions";
import { programTiers } from "@/data/programs";
import { cn } from "@/lib/utils";

/**
 * Sticky in-page navigator for the four tier sections. Tracks the section in
 * view (IntersectionObserver, no scroll listeners) and glides an indicator to it.
 */
export function TierNavigator() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = programTiers
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => Boolean(el));
    // Keep the full visibility state: callbacks only report elements that changed.
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const current = programTiers.find((t) => visible.has(t.id));
        setActive(current ? current.id : null);
      },
      // A band just below the sticky chrome decides the "current" tier.
      { rootMargin: "-150px 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Program tiers"
      className="sticky top-18 z-40 border-b border-border bg-cream-50/85 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="container-site">
        <LayoutGroup id="tier-nav">
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {programTiers.map((tier) => {
              const isActive = active === tier.id;
              return (
                <li key={tier.id} className="shrink-0">
                  <a
                    href={`#${tier.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-cream-50" : "text-muted-foreground hover:text-heading",
                    )}
                  >
                    {isActive ? (
                      <motion.span layoutId="tier-pill" className="absolute inset-0 rounded-full bg-royal-500" transition={spring.smooth} />
                    ) : null}
                    <span className={cn("notation relative text-xs", isActive ? "text-ember-400" : "text-royal-500/60")}>
                      {tier.index}
                    </span>
                    <span className="relative">{tier.shortName}</span>
                    <span className={cn("notation relative hidden text-xs sm:inline", isActive ? "text-cream-200/70" : "text-muted-foreground/70")}>
                      {tier.rating}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
      </div>
    </nav>
  );
}
