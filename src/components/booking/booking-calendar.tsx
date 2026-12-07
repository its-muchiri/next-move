"use client";

import { useState } from "react";
import { RadioGroup } from "radix-ui";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, fromDateKey, monthGrid, toDateKey } from "@/lib/dates";
import { bookingWindowDays, coachingDays } from "@/data/pricing";
import { spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type BookingCalendarProps = {
  today: string;
  value: string | null;
  onChange: (key: string) => void;
};

/** Month calendar limited to the booking window and coaching days. */
export function BookingCalendar({ today, value, onChange }: BookingCalendarProps) {
  const start = addDays(fromDateKey(today), 1);
  const end = addDays(fromDateKey(today), bookingWindowDays);
  const [offset, setOffset] = useState(0);
  const view = new Date(start.getFullYear(), start.getMonth() + offset, 1);
  const lastMonthOffset = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  const cells = monthGrid(view.getFullYear(), view.getMonth());
  const monthLabel = view.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  const selectable = (d: Date) => d >= start && d <= end && coachingDays.includes(d.getDay());

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-serif text-title font-semibold text-heading" aria-live="polite">
          {monthLabel}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setOffset((o) => Math.max(0, o - 1))}
            disabled={offset === 0}
            aria-label="Previous month"
            className="flex size-9 items-center justify-center rounded-md text-royal-500 transition-colors hover:bg-accent-surface disabled:opacity-30"
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setOffset((o) => Math.min(lastMonthOffset, o + 1))}
            disabled={offset >= lastMonthOffset}
            aria-label="Next month"
            className="flex size-9 items-center justify-center rounded-md text-royal-500 transition-colors hover:bg-accent-surface disabled:opacity-30"
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <div aria-hidden className="mt-5 grid grid-cols-7 text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="eyebrow text-[0.625rem] text-muted-foreground">
            {d}
          </span>
        ))}
      </div>

      <RadioGroup.Root
        value={value ?? ""}
        onValueChange={onChange}
        aria-label="Preferred date"
        className="mt-3 grid grid-cols-7 gap-1"
      >
        {cells.map((d, i) => {
          if (!d) return <span key={`pad-${i}`} />;
          const key = toDateKey(d);
          const enabled = selectable(d);
          const selected = value === key;
          return (
            <RadioGroup.Item
              key={key}
              value={key}
              disabled={!enabled}
              aria-label={d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-md text-sm tabular-nums transition-colors duration-200",
                enabled ? "font-medium text-heading hover:bg-accent-surface" : "text-muted-foreground/35",
                selected && "text-cream-50 hover:bg-transparent",
              )}
            >
              {selected ? (
                <motion.span layoutId="date-pill" className="absolute inset-0 rounded-md bg-royal-500" transition={spring.smooth} />
              ) : null}
              <span className="relative">{d.getDate()}</span>
              {enabled && !selected ? <span aria-hidden className="absolute bottom-1.5 size-1 rounded-full bg-ember-500/70" /> : null}
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>
    </div>
  );
}
