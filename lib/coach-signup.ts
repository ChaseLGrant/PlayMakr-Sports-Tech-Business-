import { z } from "zod";

/** Shared (client + server) definition of the /coaches "claim a free spot" form. */

export const coachRoles = [
  { value: "head_coach", label: "Head coach" },
  { value: "assistant_coach", label: "Assistant coach" },
  { value: "recruiting_coordinator", label: "Recruiting coordinator" },
  { value: "director_of_ops", label: "Director of ops" },
  { value: "other", label: "Other" },
] as const;

export const coachDivisions = [
  { value: "juco", label: "JUCO" },
  { value: "naia", label: "NAIA" },
  { value: "ncaa_d3", label: "NCAA D3" },
  { value: "ncaa_d2", label: "NCAA D2" },
  { value: "ncaa_d1", label: "NCAA D1" },
  { value: "high_school", label: "High school" },
  { value: "other", label: "Other" },
] as const;

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

export const coachLabel = (opts: readonly { value: string; label: string }[], v: string | null | undefined) =>
  opts.find((o) => o.value === v)?.label ?? v ?? "";

const optional = (max: number, msg = `Please keep this under ${max} characters.`) =>
  z
    .string()
    .trim()
    .max(max, msg)
    .optional()
    .transform((v) => (v ? v : undefined));

export const coachFieldsSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120, "Please keep this under 120 characters."),
  email: z.string().trim().toLowerCase().max(200).email("Enter a valid email."),
  program: z.string().trim().min(2, "Enter your school or program.").max(160, "Please keep this under 160 characters."),
  role: z.enum(values(coachRoles), { message: "Choose your role." }),
  division: z
    .union([z.enum(values(coachDivisions)), z.literal("")])
    .optional()
    .transform((v) => (v ? v : undefined)),
  phone: optional(30)
    .refine((v) => !v || /^[+()\-.\s\d]{7,30}$/.test(v), "Enter a valid phone number.")
    .refine((v) => !v || (v.match(/\d/g)?.length ?? 0) >= 7, "Enter a valid phone number."),
  timeSink: optional(2000),
});

export const coachSignupSchema = coachFieldsSchema.extend({
  attribution: z
    .object({
      utm_source: z.string().max(200).optional(),
      utm_medium: z.string().max(200).optional(),
      utm_campaign: z.string().max(200).optional(),
      utm_content: z.string().max(200).optional(),
      referrer: z.string().max(500).optional(),
    })
    .partial()
    .optional(),
  // Spam signals
  website_url: z.string().max(200).optional(), // honeypot: must be empty
  startedAt: z.number().optional(),
});

export type CoachSignupInput = z.input<typeof coachSignupSchema>;
export type CoachSignup = z.output<typeof coachSignupSchema>;
