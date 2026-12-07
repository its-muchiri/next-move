"use client";

import { useState } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { duration, ease, spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";

type Tab = { id: string; label: string; content: React.ReactNode };

/** Segmented tabs with a gliding indicator (layoutId) and crossfading panels. */
export function Tabs({ tabs, className, label }: { tabs: Tab[]; className?: string; label: string }) {
  const [value, setValue] = useState(tabs[0]?.id);
  const active = tabs.find((t) => t.id === value);

  return (
    <TabsPrimitive.Root value={value} onValueChange={setValue} className={className}>
      <LayoutGroup id={`tabs-${label}`}>
        <TabsPrimitive.List aria-label={label} className="inline-flex rounded-full border border-border bg-card p-1">
          {tabs.map((tab) => (
            <TabsPrimitive.Trigger
              key={tab.id}
              value={tab.id}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                value === tab.id ? "text-cream-50" : "text-muted-foreground hover:text-heading",
              )}
            >
              {value === tab.id ? (
                <motion.span layoutId="tab-pill" className="absolute inset-0 -z-0 rounded-full bg-royal-500" transition={spring.smooth} />
              ) : null}
              <span className="relative">{tab.label}</span>
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </LayoutGroup>
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <TabsPrimitive.Content key={active.id} value={active.id} forceMount asChild>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: duration.fast, ease: ease.outQuart }}
            >
              {active.content}
            </motion.div>
          </TabsPrimitive.Content>
        ) : null}
      </AnimatePresence>
    </TabsPrimitive.Root>
  );
}
