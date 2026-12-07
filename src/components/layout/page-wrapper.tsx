import type { RouteKey } from "@/config/routes";
import { PageTransition } from "@/components/animation/page-transition";

/** Standard page shell: route transition identity + consistent stacking. */
export function PageWrapper({ route, children }: { route: RouteKey; children: React.ReactNode }) {
  return (
    <PageTransition route={route}>
      <div className="flex flex-col">{children}</div>
    </PageTransition>
  );
}
