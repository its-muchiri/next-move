/**
 * Route registry — single source of truth for navigation, page identity and
 * route-transition identity. Add a page here first, then create its folder in
 * src/app and wrap it in <PageTransition route="…">.
 */
export const routes = {
  home: { href: "/", label: "Home", transition: "Strategic chessboard reveal" },
  programs: { href: "/programs", label: "Programs", transition: "Horizontal progressive reveal" },
  about: { href: "/about", label: "About", transition: "Vertical editorial reveal" },
  pricing: { href: "/pricing", label: "Pricing", transition: "Cream-to-blue crossfade" },
  resources: { href: "/resources", label: "Resources", transition: "Expanding card reveal" },
  contact: { href: "/contact", label: "Contact", transition: "Split-screen opening" },
  // Legal pages: not in the primary nav; they share the editorial transition.
  terms: { href: "/terms", label: "Terms of Coaching", transition: "Vertical editorial reveal" },
  privacy: { href: "/privacy", label: "Privacy Policy", transition: "Vertical editorial reveal" },
  fairPlay: { href: "/fair-play", label: "Fair Play Policy", transition: "Vertical editorial reveal" },
} as const;

export type RouteKey = keyof typeof routes;

export const primaryNavigation: RouteKey[] = [
  "home",
  "programs",
  "about",
  "pricing",
  "resources",
  "contact",
];

/** Is `pathname` inside the section that `href` represents? */
export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
