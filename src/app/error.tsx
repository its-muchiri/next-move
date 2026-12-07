"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

/** Route-level error boundary. Never exposes error details to visitors. */
export default function ErrorBoundary({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Hook point for an error-reporting service (server-only DSN via a route handler).
    console.error(error);
  }, [error]);

  return (
    <section className="container-site section-y flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="notation text-sm text-royal-500">?? — an unexpected position</p>
      <h1 className="mt-4 font-serif text-headline-lg font-semibold text-heading">Something went wrong</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This page hit an error. Try again, or head back to the homepage.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button onClick={() => retry()}>
          <RotateCcw aria-hidden className="size-4" /> Try again
        </Button>
        <ButtonLink href="/" variant="outline">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
