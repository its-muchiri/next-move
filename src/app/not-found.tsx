import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/config/routes";

export default function NotFound() {
  return (
    <section className="surface-royal flex min-h-[70dvh] items-center">
      <div className="container-site text-center">
        <p className="notation text-sm text-ember-400">404 · ?? </p>
        <h1 className="mt-4 text-headline-lg">That move isn&apos;t on the board.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <ButtonLink href={routes.home.href} className="mt-8" withArrow>
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
