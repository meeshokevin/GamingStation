"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { gameSession } from "@/lib/schema";
import { sanitizeText } from "@/lib/booking-schema";

export type ActionResult = { ok: true } | { ok: false; error: string };

const SETUPS = [
  "PS5 Console",
  "Logitech G29 Racing Wheel",
  "Squad / Multiplayer",
] as const;

const startSchema = z.object({
  customerName: z
    .string()
    .max(60, "Name must be under 60 characters.")
    .optional()
    .transform((value) => (value ? sanitizeText(value) : "")),
  game: z
    .string()
    .min(1, "Choose a game.")
    .max(60, "Game name must be under 60 characters.")
    .transform(sanitizeText),
  setup: z.enum(SETUPS, { message: "Choose a setup." }),
  players: z.coerce
    .number()
    .int()
    .min(1, "At least 1 player.")
    .max(8, "Maximum 8 players."),
  durationMinutes: z.coerce
    .number()
    .int()
    .min(15, "Minimum 15 minutes.")
    .max(600, "Maximum 10 hours."),
  ratePerHour: z.coerce
    .number()
    .int()
    .min(1, "Rate must be at least ₹1/hour.")
    .max(10_000, "Rate looks too high."),
});

export async function startSession(
  input: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();

  const parsed = startSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Check the session details.",
    };
  }

  const data = parsed.data;
  const startedAt = new Date();
  const endsAt = new Date(
    startedAt.getTime() + data.durationMinutes * 60_000,
  );

  try {
    await db.insert(gameSession).values({
      customerName: data.customerName || null,
      game: data.game,
      setup: data.setup,
      players: data.players,
      durationMinutes: data.durationMinutes,
      ratePerHourPaise: data.ratePerHour * 100,
      startedAt,
      endsAt,
      createdByUserId: admin.user.id,
    });
  } catch {
    return { ok: false, error: "Could not start the session. Try again." };
  }

  revalidatePath("/admin");
  return { ok: true };
}

/**
 * Bills the session on actual elapsed time, rounded up to the next whole
 * minute, at the rate fixed when the session started. Overtime is included.
 */
export async function endSession(sessionId: string): Promise<ActionResult> {
  await requireAdmin();

  if (!sessionId || typeof sessionId !== "string") {
    return { ok: false, error: "Invalid session." };
  }

  try {
    const [row] = await db
      .select()
      .from(gameSession)
      .where(
        and(
          eq(gameSession.id, sessionId),
          eq(gameSession.status, "active"),
        ),
      )
      .limit(1);

    if (!row) {
      return { ok: false, error: "That session is no longer active." };
    }

    const endedAt = new Date();
    const elapsedMinutes = Math.max(
      1,
      Math.ceil((endedAt.getTime() - row.startedAt.getTime()) / 60_000),
    );
    // Round the bill to the nearest rupee.
    const amountPaise =
      Math.round((elapsedMinutes * row.ratePerHourPaise) / 60 / 100) * 100;

    await db
      .update(gameSession)
      .set({
        status: "completed",
        endedAt,
        amountPaise,
      })
      .where(eq(gameSession.id, sessionId));
  } catch {
    return { ok: false, error: "Could not end the session. Try again." };
  }

  revalidatePath("/admin");
  return { ok: true };
}

/** Discard a session started by mistake — no bill, removed from history. */
export async function cancelSession(sessionId: string): Promise<ActionResult> {
  await requireAdmin();

  if (!sessionId || typeof sessionId !== "string") {
    return { ok: false, error: "Invalid session." };
  }

  try {
    await db
      .delete(gameSession)
      .where(
        and(eq(gameSession.id, sessionId), eq(gameSession.status, "active")),
      );
  } catch {
    return { ok: false, error: "Could not cancel the session. Try again." };
  }

  revalidatePath("/admin");
  return { ok: true };
}
