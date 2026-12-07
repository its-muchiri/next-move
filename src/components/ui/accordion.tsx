"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";

/**
 * Spring accordion. Radix handles semantics/keyboard (aria-expanded, arrow
 * keys); content height uses Radix's measured --radix-accordion-content-height
 * with a CSS transition (the one sanctioned height animation).
 */
export function Accordion({
  items,
  className,
}: {
  items: { id: string; question: string; answer: React.ReactNode }[];
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="overflow-hidden rounded-lg border border-border bg-card transition-colors data-[state=open]:border-border-strong"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-medium text-heading">
              {item.question}
              <motion.span
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ember-100 text-ember-600 transition-transform duration-500 ease-(--ease-out-expo) group-data-[state=open]:rotate-45"
                whileTap={{ scale: 0.9 }}
                transition={spring.snappy}
              >
                <Plus aria-hidden className="size-4" />
              </motion.span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-[nm-accordion-up_300ms_var(--ease-out-quart)] data-[state=open]:animate-[nm-accordion-down_450ms_var(--ease-out-expo)]">
            <div className="px-6 pb-6 text-muted-foreground">{item.answer}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
