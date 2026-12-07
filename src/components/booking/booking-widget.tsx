"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup } from "radix-ui";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowLeft, CalendarClock, Clock, Globe, PlugZap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { packages, sessionTypes, timePreferences } from "@/data/pricing";
import { bookingDetailsSchema, type BookingDetailsInput } from "@/lib/validation/booking";
import { requestBooking } from "@/lib/actions/booking";
import type { FormResult } from "@/lib/validation/newsletter";
import { fromDateKey } from "@/lib/dates";
import { formatPrice } from "@/lib/pricing";
import { useClientToday } from "@/hooks/use-client-now";
import { duration, ease, spring } from "@/animations/transitions";
import { cn } from "@/lib/utils";
import { Field, fieldClass } from "@/components/forms/form-field";
import { BookingCalendar } from "./booking-calendar";
import { usePricing } from "./pricing-provider";

type Step = "select" | "details" | "result";
const STEPS: { id: Step; label: string }[] = [
  { id: "select", label: "Session & time" },
  { id: "details", label: "Your details" },
  { id: "result", label: "Request" },
];

const stepMotion = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.outExpo } },
  exit: { opacity: 0, x: -24, transition: { duration: duration.fast, ease: ease.in } },
};

/**
 * Session *request* flow. No scheduling tool is connected, so times are
 * preferences (not live availability) and the final step reports honestly
 * that nothing was sent. See src/lib/actions/booking.ts.
 */
export function BookingWidget() {
  const { currency, sessionType, setSessionType } = usePricing();
  const { today, timeZone } = useClientToday();
  const [step, setStep] = useState<Step>("select");
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [result, setResult] = useState<FormResult | null>(null);
  const [pending, startTransition] = useTransition();

  const form = useForm<BookingDetailsInput>({ resolver: zodResolver(bookingDetailsSchema) });
  const { register, handleSubmit, formState } = form;

  const session = sessionTypes.find((s) => s.id === sessionType) ?? sessionTypes[0];
  const pkg = packages.find((p) => p.id === session.packageId);
  const priceLabel = pkg ? `${formatPrice(pkg.prices[currency], currency)} ${pkg.cadenceLabel}` : "Free";
  const dateLabel = date
    ? fromDateKey(date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
    : null;

  const onSubmit = handleSubmit((details) => {
    if (!date || !time) return;
    startTransition(async () => {
      try {
        setResult(
          await requestBooking({ ...details, sessionType, date, time, timeZone: timeZone ?? "UTC", currency }),
        );
      } catch {
        setResult({ status: "error", message: "Something went wrong. Please try again." });
      }
      setStep("result");
    });
  });

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
      {/* Header: session type + progress */}
      <div className="flex flex-col gap-5 border-b border-border p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
        <h3 data-booking-focus tabIndex={-1} className="sr-only">
          Booking request form
        </h3>
        <LayoutGroup id="session-type">
          <RadioGroup.Root
            value={sessionType}
            onValueChange={(v) => setSessionType(v as typeof sessionType)}
            aria-label="Session type"
            disabled={step !== "select"}
            className="flex flex-wrap gap-1.5"
          >
            {sessionTypes.map((s) => {
              const active = s.id === sessionType;
              return (
                <RadioGroup.Item
                  key={s.id}
                  value={s.id}
                  className={cn(
                    "relative rounded-full border px-4 py-2 text-sm font-medium transition-[color,opacity] disabled:cursor-not-allowed disabled:opacity-55",
                    active ? "border-transparent text-royal-900" : "border-border text-muted-foreground hover:border-border-strong hover:text-heading",
                  )}
                >
                  {active ? (
                    <motion.span layoutId="session-pill" className="absolute inset-0 rounded-full bg-ember-500" transition={spring.smooth} />
                  ) : null}
                  <span className="relative">{s.label}</span>
                </RadioGroup.Item>
              );
            })}
          </RadioGroup.Root>
        </LayoutGroup>

        <ol className="flex items-center gap-3" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s.id} className="flex items-center gap-2" aria-current={s.id === step ? "step" : undefined}>
              <span
                className={cn(
                  "notation flex size-6 items-center justify-center rounded-full text-[0.6875rem] font-semibold transition-colors duration-300",
                  i <= stepIndex ? "bg-royal-500 text-cream-50" : "bg-accent-surface text-royal-500/60",
                )}
              >
                {i + 1}
              </span>
              <span className={cn("hidden text-xs font-medium sm:inline", i === stepIndex ? "text-heading" : "text-muted-foreground")}>
                {s.label}
              </span>
              {i < STEPS.length - 1 ? <span aria-hidden className="hidden h-px w-5 bg-border sm:block" /> : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="relative p-5 sm:p-7 lg:p-9">
        <AnimatePresence mode="wait" initial={false}>
          {step === "select" ? (
            <motion.div key="select" {...stepMotion} className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                {today ? (
                  <BookingCalendar today={today} value={date} onChange={setDate} />
                ) : (
                  <div className="aspect-[7/6] animate-pulse rounded-lg bg-accent-surface/60" aria-label="Loading calendar" />
                )}
                <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                  <Globe aria-hidden className="size-3.5" />
                  Times shown in your time zone{timeZone ? <span className="notation text-royal-500">({timeZone})</span> : null}
                </p>
              </div>

              <div className="flex flex-col lg:border-l lg:border-border lg:pl-10">
                <p className="eyebrow text-[0.625rem] text-royal-500">Preferred start time</p>
                <p className="mt-2 font-serif text-title font-semibold text-heading">{dateLabel ?? "Choose a date first"}</p>
                <RadioGroup.Root
                  value={time ?? ""}
                  onValueChange={setTime}
                  disabled={!date}
                  aria-label="Preferred start time"
                  className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2"
                >
                  {timePreferences.map((t) => {
                    const active = t.value === time;
                    return (
                      <RadioGroup.Item
                        key={t.value}
                        value={t.value}
                        className={cn(
                          "notation relative h-11 rounded-md border text-sm transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-35",
                          active
                            ? "border-royal-500 bg-royal-500 font-semibold text-cream-50"
                            : "border-border-strong bg-cream-50 text-heading hover:border-royal-500",
                        )}
                      >
                        {t.label}
                      </RadioGroup.Item>
                    );
                  })}
                </RadioGroup.Root>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  These are preferences, not reserved slots. The coach confirms the final time by email.
                </p>
                <div className="mt-auto pt-8">
                  <Button className="w-full" withArrow disabled={!date || !time} onClick={() => setStep("details")}>
                    Next: your details
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}

          {step === "details" ? (
            <motion.div key="details" {...stepMotion} className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
              <Summary session={session.label} duration={session.durationMinutes} date={dateLabel} time={time} timeZone={timeZone} price={priceLabel} />
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field idPrefix="booking" label="Full name" error={formState.errors.name?.message} required>
                  {(id, describedBy) => (
                    <input id={id} autoComplete="name" aria-invalid={!!formState.errors.name} aria-describedby={describedBy} className={fieldClass} {...register("name")} />
                  )}
                </Field>
                <Field idPrefix="booking" label="Email" error={formState.errors.email?.message} required>
                  {(id, describedBy) => (
                    <input id={id} type="email" autoComplete="email" aria-invalid={!!formState.errors.email} aria-describedby={describedBy} className={fieldClass} {...register("email")} />
                  )}
                </Field>
                <Field idPrefix="booking" label="Current rating" hint="FIDE, Lichess or Chess.com — optional" className="sm:col-span-2">
                  {(id, describedBy) => (
                    <input id={id} placeholder="e.g. 1650 Lichess rapid" aria-describedby={describedBy} className={cn(fieldClass, "notation")} {...register("rating")} />
                  )}
                </Field>
                <Field idPrefix="booking" label="What would you like to work on?" error={formState.errors.message?.message} className="sm:col-span-2">
                  {(id, describedBy) => (
                    <textarea id={id} rows={4} aria-invalid={!!formState.errors.message} aria-describedby={describedBy} className={cn(fieldClass, "resize-y")} {...register("message")} />
                  )}
                </Field>
                <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-between">
                  <Button variant="ghost" onClick={() => setStep("select")} type="button">
                    <ArrowLeft aria-hidden className="size-4" /> Back
                  </Button>
                  <Button type="submit" withArrow disabled={pending}>
                    {pending ? "Sending…" : "Send request"}
                  </Button>
                </div>
              </form>
            </motion.div>
          ) : null}

          {step === "result" && result ? (
            <motion.div key="result" {...stepMotion} className="grid gap-10 lg:grid-cols-[1fr_1.4fr]" role="status">
              <Summary session={session.label} duration={session.durationMinutes} date={dateLabel} time={time} timeZone={timeZone} price={priceLabel} />
              <div className="flex flex-col items-start">
                <span className="flex size-12 items-center justify-center rounded-full bg-ember-100 text-ember-600">
                  <PlugZap aria-hidden className="size-5" />
                </span>
                <h4 className="mt-5 font-serif text-headline font-semibold text-heading">
                  {result.status === "success" ? "Request sent" : result.status === "error" ? "Please check your details" : "Request not sent yet"}
                </h4>
                <p className="mt-3 max-w-md text-muted-foreground">{result.message}</p>
                {result.status === "unavailable" ? (
                  <p className="mt-3 max-w-md text-sm text-muted-foreground">
                    Your selection hasn&apos;t been stored or shared anywhere. Online requests open as soon as a booking tool is connected.
                  </p>
                ) : null}
                <Button variant="outline" className="mt-8" onClick={() => setStep("details")}>
                  <ArrowLeft aria-hidden className="size-4" /> Edit request
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Summary(props: { session: string; duration: number; date: string | null; time: string | null; timeZone: string | null; price: string }) {
  return (
    <dl className="h-fit space-y-4 rounded-xl bg-accent-surface p-6">
      <div>
        <dt className="eyebrow text-[0.625rem] text-royal-600">Session</dt>
        <dd className="mt-1 font-serif text-title font-semibold text-heading">{props.session}</dd>
      </div>
      <div className="flex items-center gap-2 text-sm text-foreground">
        <CalendarClock aria-hidden className="size-4 text-royal-500" />
        <dt className="sr-only">Preferred date and time</dt>
        <dd>
          {props.date} · <span className="notation">{props.time}</span>
        </dd>
      </div>
      <div className="flex items-center gap-2 text-sm text-foreground">
        <Clock aria-hidden className="size-4 text-royal-500" />
        <dt className="sr-only">Duration</dt>
        <dd>
          {props.duration} minutes{props.timeZone ? <span className="notation text-muted-foreground"> · {props.timeZone}</span> : null}
        </dd>
      </div>
      <div className="border-t border-royal-500/15 pt-4">
        <dt className="eyebrow text-[0.625rem] text-royal-600">Price</dt>
        <dd className="notation mt-1 text-sm font-semibold text-heading">{props.price}</dd>
        <dd className="mt-1 text-xs text-muted-foreground">Nothing is charged online.</dd>
      </div>
    </dl>
  );
}
