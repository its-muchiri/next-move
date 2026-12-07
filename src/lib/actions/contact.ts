"use server";

import { contactSchema } from "@/lib/validation/contact";
import type { FormResult } from "@/lib/validation/newsletter";

/**
 * Contact boundary. No email delivery is integrated, so after server-side
 * validation this returns `unavailable` — the visitor is told the message was
 * not sent. To integrate: send with a server-only key (e.g. RESEND_API_KEY),
 * to a server-only CONTACT_INBOX address, and return `success` only on 2xx.
 */
export async function sendContactMessage(input: unknown): Promise<FormResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }
  if (parsed.data.website) {
    // Bot submission (honeypot filled). Nothing is sent either way.
    return { status: "error", message: "Your message could not be processed." };
  }
  return {
    status: "unavailable",
    message: "The contact form isn't connected yet, so your message was not sent.",
  };
}
