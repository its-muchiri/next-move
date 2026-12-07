"use client";

import { useSyncExternalStore } from "react";
import { toDateKey } from "@/lib/dates";

const noop = () => () => {};

/**
 * Today's local date key and the visitor's time zone, read only on the client.
 * Returns null during prerender so static HTML never bakes in a stale date.
 */
export function useClientToday() {
  const today = useSyncExternalStore(noop, () => toDateKey(new Date()), () => null);
  const timeZone = useSyncExternalStore(
    noop,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null,
  );
  return { today, timeZone };
}
