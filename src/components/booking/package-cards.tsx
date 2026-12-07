"use client";

import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/animation/stagger";
import { packages } from "@/data/pricing";
import { bundleSavings, formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { AnimatedPrice } from "./animated-price";
import { usePricing } from "./pricing-provider";

export function PackageCards() {
  const { currency, startBooking } = usePricing();
  return (
    <StaggerContainer className="grid items-stretch gap-5 lg:grid-cols-3">
      {packages.map((pkg) => {
        const saving = bundleSavings(pkg, currency);
        return (
          <StaggerItem key={pkg.id} className={cn("relative h-full", pkg.featured && "lg:-my-4")}>
            {/* Outside the card: interactive cards clip overflow for their spotlight. */}
            {pkg.featured ? (
              <Badge variant="accent" className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 shadow-ember">
                Most popular
              </Badge>
            ) : null}
            <Card
              interactive
              variant={pkg.featured ? "featured" : "default"}
              className={cn("flex h-full flex-col", pkg.featured && "lg:py-12")}
            >
              <p className="eyebrow text-[0.625rem] text-royal-500">{pkg.eyebrow}</p>
              <h3 className="mt-3 text-title">{pkg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>

              <div className="mt-7 border-y border-border py-6">
                <p className="flex items-baseline gap-2">
                  <AnimatedPrice
                    amount={pkg.prices[currency]}
                    currency={currency}
                    className="font-serif text-headline-lg font-semibold tabular-nums text-heading"
                  />
                  <span className="text-sm text-muted-foreground">/ {pkg.cadenceLabel}</span>
                </p>
                <p className="mt-2 text-xs font-medium text-royal-500">
                  {saving ? (
                    <>
                      {pkg.billingNote} · <span className="text-ember-600">Save {formatPrice(saving, currency)} vs single sessions</span>
                    </>
                  ) : (
                    pkg.billingNote
                  )}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-snug text-foreground">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ember-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={pkg.featured ? "primary" : "outline"}
                withArrow
                className="mt-8 w-full"
                onClick={() => startBooking(pkg.id)}
                aria-label={`${pkg.cta}: go to the booking form`}
              >
                {pkg.cta}
              </Button>
            </Card>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
