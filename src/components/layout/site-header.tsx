"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";

/**
 * Sticky slate header. Anchored during route transitions
 * (viewTransitionName: site-header). Gains depth once the page scrolls; no
 * height change, so nothing below it shifts.
 */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500 ease-(--ease-out-quart)",
        scrolled
          ? "border-white/5 bg-graphite-700/90 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.5)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-graphite-500",
      )}
    >
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <NavigationLink href={routes.home.href} aria-label="Next Move — home" className="rounded-md">
          <Logo />
        </NavigationLink>

        <DesktopNavigation className="hidden lg:block" />

        <div className="flex items-center gap-2">
          <motion.div
            className="hidden sm:block"
            animate={{ scale: scrolled ? 0.96 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <ButtonLink href={siteConfig.primaryCta.href} size="sm">
              {siteConfig.primaryCta.label}
            </ButtonLink>
          </motion.div>
          <MobileNavigation className="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
