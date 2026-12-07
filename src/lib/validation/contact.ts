import { z } from "zod";

export const INTERESTS = ["private", "group", "school", "workshop", "bootcamp", "other"] as const;
export type Interest = (typeof INTERESTS)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "Enter your name." }).max(120),
  email: z.email({ error: "Enter a valid email address." }).trim().max(254),
  interest: z.enum(INTERESTS, { error: "Choose what you're interested in." }),
  rating: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(10, { error: "Tell us a little more (at least 10 characters)." })
    .max(2000, { error: "Please keep it under 2,000 characters." }),
  /** Honeypot. Humans never see or fill this field. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
