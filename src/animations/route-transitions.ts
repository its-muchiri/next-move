/**
 * Route-transition identity. Every internal navigation (via <NavigationLink>)
 * is tagged with NAV_TRANSITION_TYPE; each page's <PageTransition> maps that
 * type to its own enter class. The keyframes live in src/styles/view-transitions.css.
 */
import type { RouteKey } from "@/config/routes";

export const NAV_TRANSITION_TYPE = "nm-nav";

export const routeEnterClass: Record<RouteKey, string> = {
  home: "nm-enter-home",
  programs: "nm-enter-programs",
  about: "nm-enter-about",
  pricing: "nm-enter-pricing",
  resources: "nm-enter-resources",
  contact: "nm-enter-contact",
  terms: "nm-enter-about",
  privacy: "nm-enter-about",
  fairPlay: "nm-enter-about",
};

export const routeExitClass = "nm-exit";
