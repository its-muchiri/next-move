import { AnimatedCounter } from "@/components/animation/animated-counter";
import type { Stat } from "@/types/content";
import { cn } from "@/lib/utils";

export function StatCounter({ stat, className }: { stat: Stat; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <AnimatedCounter
        value={stat.value}
        prefix={stat.prefix}
        suffix={stat.suffix}
        decimals={stat.decimals}
        className="font-serif text-headline-lg font-semibold tabular-nums text-heading"
      />
      <span className="h-px w-10 bg-ember-500" aria-hidden />
      <p className="text-sm leading-relaxed text-muted-foreground">{stat.label}</p>
    </div>
  );
}
