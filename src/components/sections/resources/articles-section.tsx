"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Clock } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { resourcesPage, type ArticleCategory } from "@/data/resources";
import { duration, ease, spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";

type Filter = "All" | ArticleCategory;

export function ArticlesSection() {
  const a = resourcesPage.articles;
  const [filter, setFilter] = useState<Filter>("All");
  const items = filter === "All" ? a.items : a.items.filter((i) => i.category === filter);
  const filters: Filter[] = ["All", ...a.categories];

  return (
    <SectionContainer id="articles" tone="pale" className="scroll-mt-14" aria-labelledby="articles-title">
      <SectionHeading id="articles-title" eyebrow={a.eyebrow} title={a.title} description={a.description} />

      <LayoutGroup id="article-filter">
        <div role="group" aria-label="Filter articles by topic" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  active ? "border-transparent text-cream-50" : "border-border-strong text-muted-foreground hover:text-heading",
                )}
              >
                {active ? <motion.span layoutId="article-pill" className="absolute inset-0 rounded-full bg-royal-500" transition={spring.smooth} /> : null}
                <span className="relative">{f}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="sr-only" aria-live="polite">
        {items.length} {items.length === 1 ? "article" : "articles"} shown
      </p>
      <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.outExpo } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: duration.fast } }}
            >
              <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-[0.625rem] text-royal-500">{item.category}</span>
                  <Badge variant="subtle">Coming soon</Badge>
                </div>
                <h3 className="mt-4 font-serif text-title font-semibold text-heading">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <p className="notation mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock aria-hidden className="size-3.5" /> {item.readingTime} min read · PGN included
                </p>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </SectionContainer>
  );
}
