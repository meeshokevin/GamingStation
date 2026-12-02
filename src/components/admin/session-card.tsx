"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CircleStop,
  Loader2,
  Timer,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { cancelSession, endSession } from "@/app/admin/actions";

export interface ActiveSessionView {
  id: string;
  customerName: string | null;
  game: string;
  setup: string;
  players: number;
  durationMinutes: number;
  ratePerHour: number;
  startedAt: string;
  endsAt: string;
}

function formatClock(totalSeconds: number): string {
  const abs = Math.abs(totalSeconds);
  const hours = Math.floor(abs / 3600);
  const minutes = Math.floor((abs % 3600) / 60);
  const seconds = abs % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`;
}

function formatINR(paise: number): string {
  return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
}

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function SessionCard({ session }: { session: ActiveSessionView }) {
  const router = useRouter();
  const now = useNow();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const startedAt = new Date(session.startedAt).getTime();
  const endsAt = new Date(session.endsAt).getTime();
  const remainingSeconds = Math.round((endsAt - now) / 1000);
  const elapsedSeconds = Math.max(0, Math.round((now - startedAt) / 1000));
  const isOvertime = remainingSeconds < 0;

  const billedMinutes = Math.max(1, Math.ceil(elapsedSeconds / 60));
  const runningPaise = Math.round(
    ((billedMinutes * session.ratePerHour) / 60) * 100,
  );

  const progress = Math.min(100, (elapsedSeconds / (session.durationMinutes * 60)) * 100);

  function handleEnd() {
    setError("");
    startTransition(async () => {
      const result = await endSession(session.id);
      if (!result.ok) setError(result.error);
      else router.refresh();
    });
  }

  function handleCancel() {
    if (
      !window.confirm(
        `Discard this session without billing?\n\n${session.game} · ${session.players} player(s)`,
      )
    ) {
      return;
    }
    setError("");
    startTransition(async () => {
      const result = await cancelSession(session.id);
      if (!result.ok) setError(result.error);
      else router.refresh();
    });
  }

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border p-5 ${
        isOvertime
          ? "border-amber-400/45 bg-amber-400/[0.07]"
          : "border-gs-violet/30 bg-gs-violet/[0.05]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gs-violet">
            <Timer className="size-3.5" aria-hidden />
            {isOvertime ? "Overtime" : "In play"}
          </p>
          <h3 className="mt-1.5 truncate font-display text-xl font-bold text-white">
            {session.game}
          </h3>
          <p className="mt-0.5 truncate text-[0.78rem] text-slate-400">
            {session.setup}
          </p>
        </div>

        <div className="text-right">
          <p
            className={`font-display text-3xl font-bold leading-none tabular-nums ${
              isOvertime ? "text-amber-300" : "text-white"
            }`}
            aria-live="off"
          >
            {isOvertime ? "+" : ""}
            {formatClock(remainingSeconds)}
          </p>
          <p className="mt-1 text-[0.66rem] uppercase tracking-wide text-slate-500">
            {isOvertime ? "over" : "left"}
          </p>
        </div>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${
            isOvertime
              ? "bg-amber-400"
              : "bg-gradient-to-r from-gs-purple to-gs-blue"
          }`}
          style={{ width: `${isOvertime ? 100 : progress}%` }}
        />
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-black/25 px-2 py-2">
          <dt className="text-[0.6rem] uppercase tracking-wide text-slate-500">
            Players
          </dt>
          <dd className="mt-0.5 flex items-center justify-center gap-1 text-[0.82rem] font-semibold text-white">
            <Users className="size-3 text-slate-400" aria-hidden />
            {session.players}
          </dd>
        </div>
        <div className="rounded-lg bg-black/25 px-2 py-2">
          <dt className="text-[0.6rem] uppercase tracking-wide text-slate-500">
            Elapsed
          </dt>
          <dd className="mt-0.5 text-[0.82rem] font-semibold tabular-nums text-white">
            {Math.floor(elapsedSeconds / 60)}m
          </dd>
        </div>
        <div className="rounded-lg bg-black/25 px-2 py-2">
          <dt className="text-[0.6rem] uppercase tracking-wide text-slate-500">
            Running
          </dt>
          <dd className="mt-0.5 text-[0.82rem] font-semibold tabular-nums text-gs-gold">
            {formatINR(runningPaise)}
          </dd>
        </div>
      </dl>

      {session.customerName ? (
        <p className="mt-3 flex items-center gap-1.5 text-[0.76rem] text-slate-400">
          <User className="size-3" aria-hidden />
          {session.customerName}
        </p>
      ) : null}

      {isOvertime ? (
        <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-amber-400/10 px-2.5 py-2 text-[0.72rem] leading-snug text-amber-200">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          Time is up — billing continues at {formatINR(session.ratePerHour * 100)}/hour.
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="mt-3 text-[0.72rem] text-rose-300">
          {error}
        </p>
      ) : null}

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={handleEnd}
          disabled={pending}
          className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-gs-purple to-gs-violet px-3 text-[0.8rem] font-semibold text-white transition-all hover:from-gs-violet hover:to-gs-purple active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <CircleStop className="size-4" aria-hidden />
          )}
          End &amp; bill
        </button>
        <button
          type="button"
          onClick={handleCancel}
          disabled={pending}
          aria-label={`Cancel session for ${session.game}`}
          className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:border-rose-400/40 hover:text-rose-300 disabled:opacity-60"
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  );
}
