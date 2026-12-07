import { z } from "zod";

export const EMAIL_LISTS = ["digest", "blunder-guide"] as const;
export type EmailList = (typeof EMAIL_LISTS)[number];

export const newsletterSchema = z.object({
  email: z.email({ error: "Enter a valid email address." }).trim().max(254),
});

export const emailCaptureSchema = newsletterSchema.extend({
  list: z.enum(EMAIL_LISTS),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export type FormResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string }
  /** No provider is connected yet — never pretend the sign-up worked. */
  | { status: "unavailable"; message: string };
