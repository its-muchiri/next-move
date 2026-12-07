import { z } from "zod";

export const bookingRequestSchema = z.object({
  sessionType: z.enum(["assessment", "diagnostic", "monthly", "bundle"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { error: "Choose a date." }),
  time: z.string().regex(/^\d{2}:\d{2}$/, { error: "Choose a time." }),
  timeZone: z.string().min(1).max(64),
  currency: z.enum(["USD", "EUR", "GBP"]),
  name: z.string().trim().min(2, { error: "Enter your name." }).max(80),
  email: z.email({ error: "Enter a valid email address." }).trim().max(254),
  rating: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(1000, { error: "Keep it under 1000 characters." }).optional().or(z.literal("")),
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

/** Fields the visitor types in the details step. */
export const bookingDetailsSchema = bookingRequestSchema.pick({ name: true, email: true, rating: true, message: true });
export type BookingDetailsInput = z.infer<typeof bookingDetailsSchema>;
