"use server";

import { emailCaptureSchema, type EmailList, type FormResult } from "@/lib/validation/newsletter";

const unavailableMessage: Record<EmailList, string> = {
  digest: "Sign-ups open soon — the Digest isn't connected to a mailing list yet.",
  "blunder-guide": "The guide isn't available to download yet — no email was collected.",
};

/**
 * Email-capture boundary (Digest newsletter, lead-magnet downloads). No email
 * provider is integrated, so after server-side validation this returns
 * `unavailable` instead of a fake success. To integrate: read the provider key
 * from a server-only env var (never NEXT_PUBLIC_*), add the contact to `list`,
 * and return `success` on 2xx.
 */
export async function subscribeToNewsletter(input: unknown): Promise<FormResult> {
  const parsed = emailCaptureSchema.safeParse(input);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid email address." };
  }
  return { status: "unavailable", message: unavailableMessage[parsed.data.list] };
}
