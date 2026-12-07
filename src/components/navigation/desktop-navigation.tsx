"use client";

import { usePathname } from "next/navigation";
import { LayoutGroup } from "motion/react";
import { routes, primaryNavigation, isActivePath } from "@/config/routes";
import { cn } from "@/lib/utils";
import { NavigationLink } from "./navigation-link";
import { ActiveNavigationIndicator } from "./active-navigation-indicator";

export function DesktopNavigation({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className={className}>
      <LayoutGroup id="desktop-nav">
        <ul className="flex items-center gap-1">
          {primaryNavigation.map((key) => {
            const { href, label } = routes[key];
            const active = isActivePath(pathname, href);
            return (
              <li key={key} className="relative">
                <NavigationLink
                  href={href}
                  trackActive
                  className={cn(
                    "relative block px-3 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
                    active ? "text-cream-50" : "text-cream-200/75 hover:text-cream-50",
                  )}
                >
                  {label}
                  {active ? <ActiveNavigationIndicator /> : null}
                </NavigationLink>
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
