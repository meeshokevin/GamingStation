import { relations } from "drizzle-orm";
import {
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

/**
 * A play session run from the admin panel.
 *
 * Money is stored as integer paise (never floats) so totals are exact.
 * `endsAt` is computed at start time from `durationMinutes`, which lets the
 * countdown survive a page refresh or a different device.
 */
export const gameSessionStatus = pgEnum("game_session_status", [
  "active",
  "completed",
]);

export const gameSession = pgTable(
  "game_session",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    /** Optional customer label, e.g. "Aarav + 2 friends". */
    customerName: text("customer_name"),
    game: text("game").notNull(),
    /** PS5 Console, Racing Wheel or Squad. */
    setup: text("setup").notNull(),
    players: integer("players").notNull().default(1),
    durationMinutes: integer("duration_minutes").notNull(),
    ratePerHourPaise: integer("rate_per_hour_paise").notNull(),
    startedAt: timestamp("started_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    status: gameSessionStatus("status").notNull().default("active"),
    /** Final billed amount, set when the session is ended. */
    amountPaise: integer("amount_paise"),
    notes: text("notes"),
    createdByUserId: text("created_by_user_id").references(() => user.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("game_session_status_idx").on(table.status),
    index("game_session_started_at_idx").on(table.startedAt),
    index("game_session_created_by_idx").on(table.createdByUserId),
  ],
);

export const gameSessionRelations = relations(gameSession, ({ one }) => ({
  createdBy: one(user, {
    fields: [gameSession.createdByUserId],
    references: [user.id],
  }),
}));

export type GameSession = typeof gameSession.$inferSelect;
export type NewGameSession = typeof gameSession.$inferInsert;
