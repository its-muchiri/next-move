import { Quote } from "lucide-react";
import type { Testimonial } from "@/types/content";
import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/animation/text-reveal";

export function TestimonialCard({ testimonial, className }: { testimonial: Testimonial; className?: string }) {
  return (
    <figure className={cn("relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-soft md:p-14", className)}>
      <Quote aria-hidden className="size-10 fill-ember-500 text-ember-500" />
      <blockquote className="mt-6">
        <TextReveal as="p" text={`“${testimonial.quote}”`} className="font-serif text-quote font-medium text-heading" />
      </blockquote>
      <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <div>
          <p className="font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.detail}</p>
        </div>
        {testimonial.result ? (
          <p className="notation rounded-full bg-accent-surface px-4 py-2 text-xs text-royal-600">
            Rating <span className="font-semibold">{testimonial.result}</span>
          </p>
        ) : null}
      </figcaption>
      <span aria-hidden className="pointer-events-none absolute -bottom-16 -right-4 select-none font-serif text-[16rem] leading-none text-royal-500/[0.05]">
        ”
      </span>
    </figure>
  );
}
