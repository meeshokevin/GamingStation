"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Play } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { startSession } from "@/app/admin/actions";

const SETUPS = [
  "PS5 Console",
  "Logitech G29 Racing Wheel",
  "Squad / Multiplayer",
] as const;

const DURATIONS = [30, 60, 90, 120] as const;

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm";

export function StartSessionForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [game, setGame] = useState<string>(siteConfig.games[0].title);
  const [setup, setSetup] = useState<string>(SETUPS[0]);
  const [players, setPlayers] = useState("1");
  const [duration, setDuration] = useState<number>(60);
  const [rate, setRate] = useState<string>(String(siteConfig.offers.hourlyPrice));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await startSession({
        customerName,
        game,
        setup,
        players,
        durationMinutes: duration,
        ratePerHour: rate,
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setCustomerName("");
      setPlayers("1");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold tracking-wide text-white">
          Start a session
        </h2>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Live timer
        </span>
      </div>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="session-customer"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Customer{" "}
            <span className="text-[0.66rem] text-slate-500">(optional)</span>
          </label>
          <input
            id="session-customer"
            name="customerName"
            type="text"
            maxLength={60}
            autoComplete="off"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            placeholder="e.g. Aarav + 2 friends"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="session-game"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Game
          </label>
          <select
            id="session-game"
            name="game"
            value={game}
            onChange={(event) => setGame(event.target.value)}
            className={inputClass}
          >
            {siteConfig.games.map((item) => (
              <option key={item.title} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Other game">Other game</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="session-setup"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Setup
          </label>
          <select
            id="session-setup"
            name="setup"
            value={setup}
            onChange={(event) => setSetup(event.target.value)}
            className={inputClass}
          >
            {SETUPS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="session-players"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Players
          </label>
          <select
            id="session-players"
            name="players"
            value={players}
            onChange={(event) => setPlayers(event.target.value)}
            className={inputClass}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={String(count)}>
                {count} {count === 1 ? "player" : "players"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="session-rate"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Rate ₹ / hour
          </label>
          <input
            id="session-rate"
            name="ratePerHour"
            type="number"
            inputMode="numeric"
            min={1}
            max={10000}
            step={1}
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-[0.76rem] font-medium text-slate-300">
            Duration
          </span>
          <div className="grid grid-cols-4 gap-2">
            {DURATIONS.map((minutes) => {
              const active = duration === minutes;
              return (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => setDuration(minutes)}
                  aria-pressed={active}
                  className={`min-h-11 rounded-xl text-[0.78rem] font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-gs-purple to-gs-violet text-white shadow-[0_8px_24px_-10px_rgba(124,58,237,0.9)]"
                      : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-gs-violet/40 hover:text-white"
                  }`}
                >
                  {minutes < 60 ? `${minutes}m` : `${minutes / 60}h`}
                </button>
              );
            })}
          </div>
          <label
            htmlFor="session-duration"
            className="mt-2 block text-[0.66rem] text-slate-500"
          >
            Custom minutes
          </label>
          <input
            id="session-duration"
            name="durationMinutes"
            type="number"
            inputMode="numeric"
            min={15}
            max={600}
            step={5}
            value={duration}
            onChange={(event) =>
              setDuration(Math.max(15, Number(event.target.value) || 15))
            }
            className={`${inputClass} mt-1`}
          />
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-[0.78rem] text-rose-300"
        >
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-[#062b14] shadow-[0_12px_34px_-12px_rgba(37,211,102,0.8)] transition-all hover:bg-[#3ee27b] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Starting…
          </>
        ) : (
          <>
            <Play className="size-4" aria-hidden />
            Start timer
          </>
        )}
      </button>
    </form>
  );
}
