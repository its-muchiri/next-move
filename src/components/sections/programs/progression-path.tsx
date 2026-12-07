"use client";

import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { inViewOnce } from "@/animations/presets";
import { duration, ease, stagger } from "@/animations/transitions";
import { programTiers, programsPage } from "@/data/programs";
import { cn } from "@/lib/utils";

/**
 * Four rating milestones on a "rank line". The line draws left→right (top→bottom
 * on mobile) as the section enters, and each milestone lands in sequence like
 * moves on a scoresheet. Every node jumps to its tier deep-dive.
 */
export function ProgressionPath() {
  const { eyebrow, title, description } = programsPage.path;
  return (
    <section className="section-y bg-background" aria-labelledby="path-title">
      <div className="container-site">
        <SectionHeading id="path-title" eyebrow={eyebrow} title={title} description={description} />

        <motion.ol
          className="relative mt-16 grid gap-5 lg:grid-cols-4 lg:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={inViewOnce}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger.items * 2, delayChildren: 0.25 } } }}
        >
          {/* Rank line: vertical on mobile, horizontal on desktop. */}
          <span aria-hidden className="absolute bottom-6 left-[1.4375rem] top-6 w-px bg-border lg:inset-x-0 lg:bottom-auto lg:top-[1.4375rem] lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[1.4375rem] top-6 w-px origin-top bg-ember-500 lg:inset-x-0 lg:bottom-auto lg:top-[1.4375rem] lg:h-px lg:w-auto lg:origin-left"
            variants={{
              hidden: { scaleY: 0, scaleX: 0 },
              visible: { scaleY: 1, scaleX: 1, transition: { duration: duration.hero * 1.4, ease: ease.inOutQuart } },
            }}
          />

          {programTiers.map((tier) => (
            <motion.li
              key={tier.id}
              className="nm-reveal relative grid grid-cols-[3rem_1fr] gap-4 lg:block"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
              }}
            >
              <span
                aria-hidden
                className={cn(
                  "notation relative z-10 flex size-12 items-center justify-center rounded-full border text-sm font-semibold",
                  tier.featured
                    ? "border-ember-500 bg-ember-500 text-royal-900 shadow-ember"
                    : "border-border-strong bg-cream-50 text-royal-500",
                )}
              >
                {tier.index}
              </span>

              <NavigationLink
                href={`#${tier.id}`}
                className={cn(
                  "group block rounded-xl border bg-card p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-lift lg:mt-6",
                  tier.featured ? "border-ember-500/60" : "border-border hover:border-border-strong",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="notation text-xs text-ember-600">{tier.rating} Elo</span>
                  <span className="eyebrow text-[0.625rem] text-muted-foreground">{tier.stage}</span>
                </span>
                <span className="mt-3 block font-serif text-title font-semibold text-heading">{tier.shortName}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{tier.focus}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-500">
                  View curriculum
                  <ArrowDownRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </span>
              </NavigationLink>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
