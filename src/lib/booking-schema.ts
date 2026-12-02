/**
 * Booking form validation.
 *
 * Defence in depth:
 *  - Every field is length-capped.
 *  - HTML tags and control characters are stripped before validation (XSS).
 *  - Phone numbers must be a real 10-digit Indian mobile (6-9 series).
 *  - Dates in the past are rejected on the client and again on submit.
 *  - The honeypot must stay empty (bots fill hidden fields).
 */

import { z } from "zod";
import { siteConfig } from "@/config/siteConfig";

/** Remove tags, angle brackets and control characters. */
export function sanitizeText(value: string): string {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Normalise +91 / spaces / dashes down to a bare 10-digit number. */
export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

const bookingTypes = siteConfig.bookingTypes as unknown as [
  string,
  ...string[],
];

export const bookingSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your full name.")
        .max(60, "Name must be under 60 characters.")
        .regex(
          /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u,
          "Use letters, spaces, dots or hyphens only.",
        ),
    ),
  phone: z
    .string()
    .transform(normalizePhone)
    .pipe(
      z
        .string()
        .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
    ),
  bookingType: z.enum(bookingTypes, {
    message: "Choose a booking type.",
  }),
  date: z
    .string()
    .min(1, "Pick your preferred date.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date.")
    .refine((value) => value >= todayISO(), "Date cannot be in the past."),
  time: z
    .string()
    .min(1, "Pick a preferred time.")
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Pick a valid time."),
  players: z.enum(["1", "2", "3", "4+"], {
    message: "Select the number of players.",
  }),
  game: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(60, "Game name must be under 60 characters."))
    .optional()
    .or(z.literal("")),
  /** Must remain empty. Any value means a bot submitted the form. */
  company: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingValues = z.output<typeof bookingSchema>;

export type BookingField = keyof BookingInput;

export function validateBooking(
  data: unknown,
):
  | { success: true; data: BookingValues }
  | { success: false; errors: Partial<Record<BookingField, string>> } {
  const result = bookingSchema.safeParse(data);
  if (result.success) return { success: true, data: result.data };

  const errors: Partial<Record<BookingField, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as BookingField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, errors };
}
