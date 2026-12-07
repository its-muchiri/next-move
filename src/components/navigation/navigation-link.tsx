"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_TRANSITION_TYPE } from "@/animations/route-transitions";
import { isActivePath } from "@/config/routes";

type NavigationLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Mark as current page when the pathname matches (sets aria-current). */
  trackActive?: boolean;
};

const isInternal = (href: string) => href.startsWith("/") && !href.startsWith("//");

/**
 * The only link component for in-app navigation. Tags navigations with the
 * route-transition type so each page plays its own enter animation. External
 * and hash links fall back to a plain <a>.
 */
export function NavigationLink({ href, trackActive = false, ...props }: NavigationLinkProps) {
  const pathname = usePathname();

  if (!isInternal(href)) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as React.ComponentProps<"a">)}
      />
    );
  }

  const samePage = href.split("#")[0] === pathname;
  const current = trackActive && isActivePath(pathname, href.split("#")[0]);

  return (
    <Link
      href={href}
      // Same-page hash links should scroll, not replay the page entrance.
      transitionTypes={samePage ? undefined : [NAV_TRANSITION_TYPE]}
      aria-current={current ? "page" : undefined}
      {...props}
    />
  );
}
