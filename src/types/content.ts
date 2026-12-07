import type { LucideIcon } from "lucide-react";

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  linkLabel?: string;
  href?: string;
};

export type ProgramTier = {
  id: string;
  tier: string;
  name: string;
  /** Rating band, e.g. "1400–1800". */
  rating: string;
  points: string[];
  featured?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  /** Human-readable result, e.g. "1550 → 1890". */
  result?: string;
};

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

export type MethodStep = { index: string; title: string; description: string; notation: string };
