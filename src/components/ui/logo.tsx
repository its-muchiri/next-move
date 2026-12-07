import { cn } from "@/lib/utils";

/**
 * Interim brand mark: a board square with a knight's-move "L" in ember.
 * Replace with the final logo asset when it exists (public/icons/).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="7" fill="#014C8F" />
      <rect x="4" y="4" width="12" height="12" rx="2" fill="#EFDDC9" fillOpacity="0.16" />
      <rect x="16" y="16" width="12" height="12" rx="2" fill="#EFDDC9" fillOpacity="0.16" />
      <path d="M10 25V10h12" fill="none" stroke="#E97619" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="10" r="3" fill="#EFDDC9" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-serif text-[1.3125rem] font-semibold tracking-[0.01em] text-cream-50">
        Next <span className="italic font-medium text-cream-200">Move</span>
      </span>
    </span>
  );
}
