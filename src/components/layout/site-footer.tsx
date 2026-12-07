import { siteConfig, footerNavigation } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { NewsletterForm } from "@/components/forms/newsletter-form";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="eyebrow font-sans text-cream-200/60">{children}</h2>;
}

export function SiteFooter() {
  const socials = siteConfig.social.filter((s): s is { label: string; href: string } => Boolean(s.href));
  const year = 2026; // Static so the footer stays cacheable; bump yearly or derive in a cached component.

  return (
    <footer className="surface-dark">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr] lg:gap-10 lg:py-20">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Elite chess pedagogy built on structured calculation, positional understanding and analytical discipline.
          </p>
          {socials.length > 0 ? (
            <ul className="mt-6 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <NavigationLink
                    href={s.href}
                    className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs font-medium text-cream-100 transition-colors hover:border-border-strong hover:text-cream-50"
                  >
                    {s.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <FooterHeading>Explore</FooterHeading>
          <ul className="mt-5 space-y-3">
            {footerNavigation.explore.map((item) => (
              <li key={item.href}>
                <NavigationLink
                  href={item.href}
                  className="text-sm text-cream-100/85 underline-offset-4 transition-colors hover:text-cream-50 hover:underline decoration-ember-500"
                >
                  {item.label}
                </NavigationLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Legal &amp; Trust</FooterHeading>
          <ul className="mt-5 space-y-3">
            {footerNavigation.legal.map((item) => (
              <li key={item.label} className="text-sm text-cream-100/55">
                {item.href ? (
                  <NavigationLink href={item.href} className="text-cream-100/85 hover:text-cream-50">
                    {item.label}
                  </NavigationLink>
                ) : (
                  <span>
                    {item.label} <span className="notation ml-1 text-[0.625rem] uppercase text-cream-200/40">soon</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>The Grandmaster Digest</FooterHeading>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            One annotated game, one calculation drill and one endgame lesson, every week.
          </p>
          <NewsletterForm className="mt-5" />
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-cream-200/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}
          </p>
          <p className="eyebrow text-[0.625rem] text-cream-200/70">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
