import { currencyMeta, packages, singleSessionPackageId } from "@/data/pricing";
import type { CoachingPackage, Currency } from "@/types/booking";

export function formatPrice(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currencyMeta[currency].locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Savings of a bundle versus buying the same number of single sessions. */
export function bundleSavings(pkg: CoachingPackage, currency: Currency) {
  if (!pkg.sessions) return null;
  const single = packages.find((p) => p.id === singleSessionPackageId);
  if (!single) return null;
  const saving = single.prices[currency] * pkg.sessions - pkg.prices[currency];
  return saving > 0 ? saving : null;
}

/** Best-guess default currency from the browser locale. */
export function currencyFromLocale(locale: string | undefined): Currency {
  if (!locale) return "USD";
  const region = locale.split("-")[1]?.toUpperCase();
  if (region === "GB") return "GBP";
  const euro = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
  if (region && euro.includes(region)) return "EUR";
  return "USD";
}
