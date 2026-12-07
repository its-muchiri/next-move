"use client";

import { RadioGroup } from "radix-ui";
import { LayoutGroup, motion } from "motion/react";
import { CURRENCIES } from "@/types/booking";
import { currencyMeta } from "@/data/pricing";
import { spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import { usePricing } from "./pricing-provider";

/** USD / EUR / GBP segmented control (radio semantics, arrow-key navigation). */
export function CurrencyToggle({ className }: { className?: string }) {
  const { currency, setCurrency } = usePricing();
  return (
    <LayoutGroup id="currency-toggle">
      <RadioGroup.Root
        value={currency}
        onValueChange={(v) => setCurrency(v as typeof currency)}
        aria-label="Display prices in"
        orientation="horizontal"
        className={cn("inline-flex rounded-full border border-border-strong bg-card p-1 shadow-soft", className)}
      >
        {CURRENCIES.map((c) => {
          const active = c === currency;
          return (
            <RadioGroup.Item
              key={c}
              value={c}
              className={cn(
                "relative flex h-10 min-w-20 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors duration-200",
                active ? "text-cream-50" : "text-muted-foreground hover:text-heading",
              )}
            >
              {active ? (
                <motion.span layoutId="currency-pill" className="absolute inset-0 rounded-full bg-royal-500" transition={spring.smooth} />
              ) : null}
              <span className={cn("notation relative", active ? "text-ember-400" : "text-royal-500/60")}>{currencyMeta[c].symbol}</span>
              <span className="relative">{currencyMeta[c].label}</span>
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>
    </LayoutGroup>
  );
}
