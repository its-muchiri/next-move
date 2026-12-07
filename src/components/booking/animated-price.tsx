"use client";

import { AnimatePresence, motion } from "motion/react";
import { duration, ease } from "@/animations/transitions";
import { formatPrice } from "@/lib/pricing";
import type { Currency } from "@/types/booking";

/** Price that rolls vertically when the currency changes. */
export function AnimatedPrice({ amount, currency, className }: { amount: number; currency: Currency; className?: string }) {
  const text = formatPrice(amount, currency);
  return (
    <span className={`relative inline-flex overflow-hidden ${className ?? ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: duration.base, ease: ease.outExpo }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
