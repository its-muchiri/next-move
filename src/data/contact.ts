/**
 * Contact page content.
 *
 * PLACEHOLDERS: response time and office hours are proposed values. Confirm
 * them before launch. Email, Lichess handle and socials come from
 * src/config/site.ts and only render when set.
 */
import { GraduationCap, Swords, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Interest } from "@/lib/validation/contact";

export const interestOptions: { value: Interest; label: string }[] = [
  { value: "private", label: "Private coaching (1-on-1)" },
  { value: "group", label: "Group cohort / tactical clinic" },
  { value: "school", label: "School partnership" },
  { value: "workshop", label: "Workshop (club or corporate)" },
  { value: "bootcamp", label: "Tournament bootcamp" },
  { value: "other", label: "Something else" },
];

export const contactPage = {
  hero: {
    eyebrow: "Direct inquiries & collaborations",
    title: "Get in touch",
    description: "Questions, school partnerships, group workshops or tournament preparation? Let's talk strategy.",
  },
  form: {
    eyebrow: "Send a message",
    title: "Tell us about your chess",
    description: "Whether it's a rating roadmap or team training, every message is read and answered personally.",
    privacyNote: "We only use your details to reply. No mailing lists, no sharing.",
  },
  channels: {
    title: "Direct channels",
    responseTitle: "Response commitment",
    /** PLACEHOLDER: confirm. */
    response: "Every inquiry is answered personally within two business days.",
    /** PLACEHOLDER: confirm hours and time zone. */
    hours: "Mon – Sat · lessons worldwide, online",
    emailPending: "Email address published at launch",
  },
  organisations: {
    eyebrow: "Organisational scope",
    title: "Formats for schools & organisations",
    description: "Delivery designed around institutional needs, scholastic leagues and competitive teams.",
    items: [
      {
        interest: "school",
        icon: GraduationCap,
        tag: "Curriculum integration",
        title: "School partnerships",
        description: "Structured curricula, teacher support and after-school competitive coaching that builds focus and problem-solving.",
        cta: "Ask about schools",
      },
      {
        interest: "workshop",
        icon: Users,
        tag: "Single or multi-day",
        title: "Group workshops",
        description: "Weekend tactical clinics and candidate-move calculation seminars for clubs, universities and teams.",
        cta: "Ask about workshops",
      },
      {
        interest: "bootcamp",
        icon: Swords,
        tag: "Tournament focused",
        title: "Tournament bootcamps",
        description: "Focused preparation before major opens: repertoire, opponent preparation and competitive stamina.",
        cta: "Ask about bootcamps",
      },
    ] satisfies { interest: Interest; icon: LucideIcon; tag: string; title: string; description: string; cta: string }[],
  },
  discovery: {
    title: "Prefer to talk live before deciding?",
    description: "Request the free 30-minute assessment: a real game review and an honest recommendation.",
  },
};
