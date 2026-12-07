import { cn } from "@/lib/utils";

/** Shared input styling for light (cream/card) surfaces. */
export const fieldClass =
  "w-full rounded-md border border-border-strong bg-cream-50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-royal-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring aria-[invalid=true]:border-danger";

/** Label + control + hint/error, wired with ids and aria-describedby. */
export function Field({
  idPrefix,
  label,
  hint,
  error,
  required,
  className,
  children,
}: {
  idPrefix: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (id: string, describedBy: string | undefined) => React.ReactNode;
}) {
  const id = `${idPrefix}-${label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-+$/, "")}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-heading">
        {label}
        {required ? (
          <span aria-hidden className="text-ember-600">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children(id, describedBy)}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
