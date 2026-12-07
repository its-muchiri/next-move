import { ViewTransition } from "react";
import type { RouteKey } from "@/config/routes";
import {
  NAV_TRANSITION_TYPE,
  routeEnterClass,
  routeExitClass,
} from "@/animations/route-transitions";

/**
 * Wrap each page's content (in page.tsx, never in a layout — layouts persist
 * and never enter/exit). Navigations tagged `nm-nav` play the page's own enter
 * animation; everything else (refresh, Suspense reveals) does not animate.
 */
export function PageTransition({ route, children }: { route: RouteKey; children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ [NAV_TRANSITION_TYPE]: routeEnterClass[route], default: "none" }}
      exit={{ [NAV_TRANSITION_TYPE]: routeExitClass, default: "none" }}
      default="none"
    >
      <div data-route={route}>{children}</div>
    </ViewTransition>
  );
}
