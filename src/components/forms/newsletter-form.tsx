"use client";

import { useId, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { newsletterSchema, type EmailList, type FormResult, type NewsletterInput } from "@/lib/validation/newsletter";
import { subscribeToNewsletter } from "@/lib/actions/newsletter";
import { cn } from "@/lib/utils";

type EmailCaptureFormProps = {
  className?: string;
  list?: EmailList;
  submitLabel?: string;
  idleNote?: string;
  /** `dark` for slate/royal bands, `light` for cream/card surfaces. */
  tone?: "dark" | "light";
  size?: "sm" | "lg";
};

/** Email capture with honest results. Used for the Digest and lead-magnet downloads. */
export function EmailCaptureForm({
  className,
  list = "digest",
  submitLabel = "Join",
  idleNote = "Weekly. No spam. Unsubscribe anytime.",
  tone = "dark",
  size = "sm",
}: EmailCaptureFormProps) {
  const id = useId();
  const [result, setResult] = useState<FormResult | null>(null);
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      try {
        setResult(await subscribeToNewsletter({ ...values, list }));
      } catch {
        setResult({ status: "error", message: "Something went wrong. Please try again." });
      }
    });
  });

  const message = errors.email?.message ?? result?.message;
  const status = errors.email || result?.status === "error" ? "error" : result?.status;
  const dark = tone === "dark";

  return (
    <form onSubmit={onSubmit} noValidate className={className} aria-describedby={`${id}-status`}>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={cn(
          "flex rounded-md border p-1 transition-colors",
          dark
            ? "border-border-strong bg-black/15 focus-within:border-cream-200/70"
            : "border-border-strong bg-cream-50 focus-within:border-royal-500",
        )}
      >
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          className={cn(
            "min-w-0 flex-1 bg-transparent px-3 text-sm focus:outline-none",
            dark ? "text-cream-50 placeholder:text-cream-200/40" : "text-foreground placeholder:text-muted-foreground/60",
            size === "lg" && "text-base",
          )}
          {...register("email")}
        />
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "shrink-0 rounded-[0.4rem] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60",
            size === "lg" ? "h-11 px-5" : "h-9",
          )}
        >
          {pending ? "Sending…" : submitLabel}
        </button>
      </div>
      <div id={`${id}-status`} aria-live="polite" className="min-h-5 pt-2">
        <AnimatePresence mode="wait">
          {message ? (
            <motion.p
              key={message}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn("text-xs", status === "error" ? "text-danger" : "text-muted-foreground")}
            >
              {message}
            </motion.p>
          ) : (
            <p className="text-xs text-muted-foreground">{idleNote}</p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

/** Footer Digest sign-up. */
export function NewsletterForm({ className }: { className?: string }) {
  return <EmailCaptureForm className={className} list="digest" />;
}
