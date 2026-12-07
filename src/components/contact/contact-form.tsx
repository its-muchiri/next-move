"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, PlugZap, ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, fieldClass } from "@/components/forms/form-field";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { sendContactMessage } from "@/lib/actions/contact";
import type { FormResult } from "@/lib/validation/newsletter";
import { interestOptions, contactPage } from "@/data/contact";
import { duration, ease } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import { useContact } from "./contact-provider";

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.outExpo } },
  exit: { opacity: 0, y: -12, transition: { duration: duration.fast, ease: ease.in } },
};

export function ContactForm() {
  const { interest } = useContact();
  const [result, setResult] = useState<FormResult | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setValue, formState } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });
  const { errors } = formState;

  // An organisation card was chosen: sync it into the form (external → form state).
  useEffect(() => {
    if (interest) setValue("interest", interest, { shouldValidate: formState.isSubmitted });
  }, [interest, setValue, formState.isSubmitted]);

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      try {
        setResult(await sendContactMessage(values));
      } catch {
        setResult({ status: "error", message: "Something went wrong. Please try again." });
      }
    });
  });

  const done = result && result.status !== "error";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {done ? (
        <motion.div key="result" {...swap} role="status" className="flex flex-col items-start py-6">
          <span className="flex size-12 items-center justify-center rounded-full bg-ember-100 text-ember-600">
            <PlugZap aria-hidden className="size-5" />
          </span>
          <h3 className="mt-5 font-serif text-headline font-semibold text-heading">
            {result.status === "success" ? "Message sent" : "Message not sent yet"}
          </h3>
          <p className="mt-3 max-w-md text-muted-foreground">{result.message}</p>
          {result.status === "unavailable" ? (
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              What you wrote is still in the form. Nothing was stored or shared.
            </p>
          ) : null}
          <Button variant="outline" className="mt-8" onClick={() => setResult(null)}>
            <ArrowLeft aria-hidden className="size-4" /> Back to the form
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" {...swap} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          <Field idPrefix="contact" label="Full name" error={errors.name?.message} required>
            {(id, d) => <input id={id} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={d} className={fieldClass} {...register("name")} />}
          </Field>
          <Field idPrefix="contact" label="Email" error={errors.email?.message} required>
            {(id, d) => (
              <input id={id} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={d} className={fieldClass} {...register("email")} />
            )}
          </Field>
          <Field idPrefix="contact" label="I'm interested in" error={errors.interest?.message} required>
            {(id, d) => (
              <div className="relative">
                <select
                  id={id}
                  defaultValue=""
                  aria-invalid={!!errors.interest}
                  aria-describedby={d}
                  className={cn(fieldClass, "appearance-none pr-10")}
                  {...register("interest")}
                >
                  <option value="" disabled>
                    Choose one…
                  </option>
                  {interestOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            )}
          </Field>
          <Field idPrefix="contact" label="Current rating" hint="FIDE, Lichess or Chess.com — optional">
            {(id, d) => <input id={id} placeholder="e.g. 1650 Lichess rapid" aria-describedby={d} className={cn(fieldClass, "notation")} {...register("rating")} />}
          </Field>
          <Field idPrefix="contact" label="Message" error={errors.message?.message} required className="sm:col-span-2">
            {(id, d) => (
              <textarea id={id} rows={6} aria-invalid={!!errors.message} aria-describedby={d} className={cn(fieldClass, "resize-y")} {...register("message")} />
            )}
          </Field>
          {/* Honeypot: hidden from people and assistive tech. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>
          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck aria-hidden className="size-4 text-royal-500" />
              {contactPage.form.privacyNote}
            </p>
            <Button type="submit" withArrow disabled={pending}>
              {pending ? "Sending…" : "Send message"}
            </Button>
          </div>
          {result?.status === "error" ? (
            <p role="alert" className="text-sm text-danger sm:col-span-2">
              {result.message}
            </p>
          ) : null}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
