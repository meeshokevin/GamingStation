/**
 * Central WhatsApp deep-linking engine.
 *
 * Security rules enforced here:
 *  - Only the two verified business numbers can ever be targeted.
 *  - Every message is URL-encoded; nothing is concatenated raw.
 *  - Opened links always use `noopener,noreferrer` to stop reverse tabnabbing.
 *  - Message length is capped so a malicious payload cannot bloat the URL.
 */

import { siteConfig } from "@/config/siteConfig";

const PRIMARY_NUMBER = siteConfig.contact.primaryPhoneRaw;
const SECONDARY_NUMBER = siteConfig.contact.secondaryPhoneRaw;

/** Immutable allowlist — the only WhatsApp endpoints this app may open. */
const ALLOWED_NUMBERS = new Set([PRIMARY_NUMBER, SECONDARY_NUMBER]);

/** Hard cap keeps deep links well under every browser/URL length limit. */
const MAX_MESSAGE_LENGTH = 1400;

export type WhatsAppTarget = "primary" | "secondary";

export interface WhatsAppOptions {
  target?: WhatsAppTarget;
}

export const whatsappTemplates = {
  general:
    "Hi Gaming Station! 🎮 I visited your website and want to check slot availability.",
  ps5Slot:
    "Hi Gaming Station! 🔥 I want to book the ₹49/hr PS5 gaming slot at V.V. Nagar.",
  gta6: "Hi Gaming Station! 🚀 I want to pre-book a GTA 6 slot. Please share the details.",
  racing:
    "Hi Gaming Station! 🏎️ I want to book the Logitech G29 Racing Wheel setup.",
  rental:
    "Hi Gaming Station! 🛍️ I'm interested in renting a PS5 console. Please share rental rates and terms.",
  squad:
    "Hi Gaming Station! 🎮 We're a group and want to book a multiplayer squad session. Please share group rates.",
} as const;

export type WhatsAppTemplateKey = keyof typeof whatsappTemplates;

/**
 * Build a safe wa.me deep link.
 * Throws if the target number is not on the allowlist, so no caller can
 * accidentally (or maliciously) redirect users to an unknown number.
 */
export function buildWhatsAppUrl(
  message: string,
  options: WhatsAppOptions = {},
): string {
  const number =
    options.target === "secondary" ? SECONDARY_NUMBER : PRIMARY_NUMBER;

  if (!ALLOWED_NUMBERS.has(number)) {
    throw new Error("Blocked WhatsApp redirect: number not on allowlist.");
  }

  const safeMessage = message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, MAX_MESSAGE_LENGTH);

  return `https://wa.me/${number}?text=${encodeURIComponent(safeMessage)}`;
}

/** Deep link for a canned template. */
export function templateUrl(
  key: WhatsAppTemplateKey,
  options?: WhatsAppOptions,
): string {
  return buildWhatsAppUrl(whatsappTemplates[key], options);
}

/** Deep link for "play this game" with the title safely embedded. */
export function gameUrl(title: string, options?: WhatsAppOptions): string {
  const cleanTitle = title.replace(/[<>]/g, "").slice(0, 80);
  return buildWhatsAppUrl(
    `Hi Gaming Station! 🎮 I want to play ${cleanTitle} at your PS5 game zone. Is a slot available?`,
    options,
  );
}

export interface BookingPayload {
  name: string;
  phone: string;
  bookingType: string;
  date: string;
  time: string;
  players: string;
  game?: string;
}

/** Structured, emoji-formatted booking message. */
export function buildBookingMessage(payload: BookingPayload): string {
  const lines = [
    "Hello Gaming Station! 🎮 I'd like to confirm a booking:",
    "",
    `• Name: ${payload.name}`,
    `• Phone: ${payload.phone}`,
    `• Service: ${payload.bookingType}`,
    `• Date & Time: ${payload.date} at ${payload.time}`,
    `• Players: ${payload.players}`,
  ];

  if (payload.game && payload.game.trim().length > 0) {
    lines.push(`• Game: ${payload.game.trim()}`);
  }

  lines.push("", "Please confirm my slot!");

  return lines.join("\n");
}

/** Booking deep link, with an explicit target for the fallback number. */
export function bookingUrl(
  payload: BookingPayload,
  options?: WhatsAppOptions,
): string {
  return buildWhatsAppUrl(buildBookingMessage(payload), options);
}

/** Every external destination the UI is allowed to link to. */
const ALLOWED_REDIRECT_HOSTS = new Set([
  "wa.me",
  "www.instagram.com",
  "instagram.com",
  "www.google.com",
  "maps.google.com",
  "google.com",
]);

/**
 * Guard for any URL that comes from data (never from user input, but this
 * keeps the rule explicit). Returns null when the destination is not trusted.
 */
export function safeExternalUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    if (!ALLOWED_REDIRECT_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Open a verified WhatsApp link in a new tab.
 * Returns false when the browser blocks the popup so the caller can show a
 * manual "tap here" fallback instead of a dead button.
 */
export function openWhatsApp(url: string): boolean {
  if (!url.startsWith("https://wa.me/")) return false;
  if (typeof window === "undefined") return false;

  const opened = window.open(url, "_blank", "noopener,noreferrer");
  return opened !== null;
}
