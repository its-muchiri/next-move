"use server";

import { bookingRequestSchema } from "@/lib/validation/booking";
import type { FormResult } from "@/lib/validation/newsletter";

/**
 * Booking-request boundary. No scheduling tool or email delivery is connected,
 * so after server-side validation this returns `unavailable`. Nothing is sent,
 * stored or charged.
 *
 * To integrate later, either:
 *  - send the request by email (Resend/Postmark) with a server-only API key, or
 *  - replace the request flow with a scheduling provider (e.g. Cal.com embed)
 *    and only show confirmation after the provider confirms the booking.
 */
export async function requestBooking(input: unknown): Promise<FormResult> {
  const parsed = bookingRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your details." };
  }

  return {
    status: "unavailable",
    message: "Online booking isn't connected yet, so this request was not sent.",
  };
}
