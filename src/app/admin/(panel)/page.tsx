import { redirect } from "next/navigation";
import { and, desc, eq, gte } from "drizzle-orm";
import { Gamepad2, Receipt, Timer, Wallet } from "lucide-react";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/admin";
import { gameSession } from "@/lib/schema";
import { siteConfig } from "@/config/siteConfig";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { StartSessionForm } from "@/components/admin/start-session-form";
import { SessionCard } from "@/components/admin/session-card";
import { ChangePasswordCard } from "@/components/admin/change-password-card";
import { BrandLogo } from "@/components/site/primitives";

/** Start of the current day in India Standard Time, as a UTC Date. */
function startOfIstDay(): Date {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const now = new Date();
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  return new Date(
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) -
      IST_OFFSET_MS,
  );
}

function formatINR(paise: number): string {
  return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
}

function formatIstTime(date: Date): string {
  return date.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const dayStart = startOfIstDay();

  let active: (typeof gameSession.$inferSelect)[] = [];
  let completedToday: (typeof gameSession.$inferSelect)[] = [];
  let loadError = "";

  try {
    [active, completedToday] = await Promise.all([
      db
        .select()
        .from(gameSession)
        .where(eq(gameSession.status, "active"))
        .orderBy(desc(gameSession.startedAt)),
      db
        .select()
        .from(gameSession)
        .where(
          and(
            eq(gameSession.status, "completed"),
            gte(gameSession.endedAt, dayStart),
          ),
        )
        .orderBy(desc(gameSession.endedAt))
        .limit(50),
    ]);
  } catch {
    loadError =
      "Could not load sessions. Check the database connection and refresh.";
  }

  const collectedToday = completedToday.reduce(
    (sum, row) => sum + (row.amountPaise ?? 0),
    0,
  );
  const playersNow = active.reduce((sum, row) => sum + row.players, 0);

  return (
    <main className="min-h-dvh bg-obsidian pb-16">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-64 opacity-60" />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-obsidian/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <span className="rounded-full border border-gs-violet/35 bg-gs-violet/10 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gs-violet">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden max-w-[12rem] truncate text-[0.72rem] text-slate-400 sm:block">
              {session.user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="relative mx-auto w-full max-w-5xl px-5 pt-7 sm:px-6">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
            Today at the station
          </h1>
          <p className="mt-1 text-[0.84rem] text-slate-400">
            {new Date().toLocaleDateString("en-IN", {
              timeZone: "Asia/Kolkata",
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            {
              icon: Timer,
              label: "In play",
              value: String(active.length),
              hint: `${playersNow} player${playersNow === 1 ? "" : "s"}`,
            },
            {
              icon: Receipt,
              label: "Finished",
              value: String(completedToday.length),
              hint: "sessions today",
            },
            {
              icon: Wallet,
              label: "Collected",
              value: formatINR(collectedToday),
              hint: "today",
            },
          ].map(({ icon: Icon, label, value, hint }) => (
            <div key={label} className="glass rounded-xl px-3 py-3">
              <p className="flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-slate-500">
                <Icon className="size-3 text-gs-violet" aria-hidden />
                {label}
              </p>
              <p className="mt-1.5 font-display text-xl font-bold leading-none text-white">
                {value}
              </p>
              <p className="mt-1 text-[0.62rem] text-slate-500">{hint}</p>
            </div>
          ))}
        </div>

        {loadError ? (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-[0.82rem] text-rose-300"
          >
            {loadError}
          </p>
        ) : null}

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <StartSessionForm />

          {/* Active sessions */}
          <section aria-labelledby="active-heading">
            <div className="flex items-baseline justify-between gap-2">
              <h2
                id="active-heading"
                className="font-display text-lg font-bold tracking-wide text-white"
              >
                Running timers
              </h2>
              <span className="text-[0.7rem] text-slate-500">
                {active.length} active
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {active.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-5 py-10 text-center">
                  <Gamepad2
                    className="mx-auto size-6 text-slate-600"
                    aria-hidden
                  />
                  <p className="mt-2.5 text-[0.86rem] font-medium text-slate-300">
                    No one is playing right now
                  </p>
                  <p className="mt-1 text-[0.76rem] text-slate-500">
                    Start a session on the left and the timer appears here.
                  </p>
                </div>
              ) : (
                active.map((row) => (
                  <SessionCard
                    key={row.id}
                    session={{
                      id: row.id,
                      customerName: row.customerName,
                      game: row.game,
                      setup: row.setup,
                      players: row.players,
                      durationMinutes: row.durationMinutes,
                      ratePerHour: Math.round(row.ratePerHourPaise / 100),
                      startedAt: row.startedAt.toISOString(),
                      endsAt: row.endsAt.toISOString(),
                    }}
                  />
                ))
              )}
            </div>
          </section>
        </div>

        {/* Today's history */}
        <section aria-labelledby="history-heading" className="mt-8">
          <div className="flex items-baseline justify-between gap-2">
            <h2
              id="history-heading"
              className="font-display text-lg font-bold tracking-wide text-white"
            >
              Completed today
            </h2>
            <span className="text-[0.7rem] text-slate-500">
              {formatINR(collectedToday)} collected
            </span>
          </div>

          {completedToday.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-5 py-10 text-center">
              <Receipt className="mx-auto size-6 text-slate-600" aria-hidden />
              <p className="mt-2.5 text-[0.86rem] font-medium text-slate-300">
                Nothing finished yet today
              </p>
              <p className="mt-1 text-[0.76rem] text-slate-500">
                Ended sessions and their bills will show up here.
              </p>
            </div>
          ) : (
            <div className="mt-3 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Completed game sessions today with billed amounts
                </caption>
                <thead>
                  <tr className="bg-white/[0.03] text-[0.62rem] uppercase tracking-[0.1em] text-slate-500">
                    <th scope="col" className="px-3 py-2.5 font-semibold">
                      Time
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">
                      Game
                    </th>
                    <th scope="col" className="hidden px-3 py-2.5 font-semibold sm:table-cell">
                      Setup
                    </th>
                    <th scope="col" className="px-3 py-2.5 text-center font-semibold">
                      P
                    </th>
                    <th scope="col" className="px-3 py-2.5 text-right font-semibold">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {completedToday.map((row) => (
                    <tr key={row.id} className="text-[0.78rem]">
                      <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-slate-400">
                        {row.endedAt ? formatIstTime(row.endedAt) : "—"}
                      </td>
                      <td className="max-w-[9rem] truncate px-3 py-2.5 font-medium text-slate-200">
                        {row.game}
                        {row.customerName ? (
                          <span className="block truncate text-[0.66rem] font-normal text-slate-500">
                            {row.customerName}
                          </span>
                        ) : null}
                      </td>
                      <td className="hidden px-3 py-2.5 text-slate-400 sm:table-cell">
                        {row.setup}
                        <span className="block text-[0.66rem] text-slate-600">
                          {formatDuration(
                            Math.max(
                              1,
                              Math.round(
                                ((row.endedAt?.getTime() ?? 0) -
                                  row.startedAt.getTime()) /
                                  60_000,
                              ),
                            ),
                          )}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center tabular-nums text-slate-400">
                        {row.players}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-right font-semibold tabular-nums text-gs-gold">
                        {formatINR(row.amountPaise ?? 0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-white/10 bg-white/[0.03]">
                    <td
                      colSpan={4}
                      className="px-3 py-2.5 text-[0.72rem] font-semibold uppercase tracking-wide text-slate-400"
                    >
                      Total today
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-right font-display text-base font-bold tabular-nums text-gs-gold">
                      {formatINR(collectedToday)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </section>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <ChangePasswordCard />
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:mt-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Account
            </p>
            <p className="mt-2 text-[0.82rem] text-slate-300">
              Signed in as{" "}
              <span className="font-medium text-white">
                {session.user.email}
              </span>
            </p>
            <p className="mt-1.5 text-[0.76rem] leading-relaxed text-slate-500">
              This is the only account that can open the admin panel. Public
              sign-up is disabled, so no visitor can create one.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-[0.68rem] text-slate-600">
          Billing is calculated on actual time played, rounded up to the next
          minute, at the rate fixed when the session started.
        </p>
      </div>
    </main>
  );
}
