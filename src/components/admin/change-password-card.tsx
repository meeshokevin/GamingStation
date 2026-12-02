"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm";

type Status = "idle" | "saving" | "saved" | "error";

export function ChangePasswordCard() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const busy = status === "saving";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (next.length < 8) {
      setStatus("error");
      setError("New password must be at least 8 characters.");
      return;
    }
    if (next !== confirm) {
      setStatus("error");
      setError("The new passwords don't match.");
      return;
    }
    if (next === current) {
      setStatus("error");
      setError("Choose a password different from the current one.");
      return;
    }

    setStatus("saving");
    const { error: changeError } = await authClient.changePassword({
      currentPassword: current,
      newPassword: next,
      revokeOtherSessions: true,
    });

    if (changeError) {
      setStatus("error");
      setError(
        changeError.status === 400
          ? "Your current password is incorrect."
          : "Could not change the password. Try again.",
      );
      return;
    }

    setCurrent("");
    setNext("");
    setConfirm("");
    setStatus("saved");
  }

  return (
    <section
      aria-labelledby="password-heading"
      className="glass mt-6 rounded-2xl p-5"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gs-violet/15 text-gs-violet">
          <KeyRound className="size-4" aria-hidden />
        </span>
        <div>
          <h2
            id="password-heading"
            className="font-display text-base font-bold tracking-wide text-white"
          >
            Change password
          </h2>
          <p className="mt-0.5 text-[0.76rem] text-slate-400">
            Signs you out on every other device.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 grid gap-3.5">
        <div>
          <label
            htmlFor="current-password"
            className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
          >
            Current password
          </label>
          <input
            id="current-password"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            required
            value={current}
            onChange={(event) => {
              setCurrent(event.target.value);
              setStatus("idle");
            }}
            className={inputClass}
          />
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="new-password"
              className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
            >
              New password
            </label>
            <input
              id="new-password"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={next}
              onChange={(event) => {
                setNext(event.target.value);
                setStatus("idle");
              }}
              placeholder="At least 8 characters"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="confirm-password"
              className="mb-1.5 block text-[0.76rem] font-medium text-slate-300"
            >
              Confirm new password
            </label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirm}
              onChange={(event) => {
                setConfirm(event.target.value);
                setStatus("idle");
              }}
              placeholder="Repeat new password"
              className={inputClass}
            />
          </div>
        </div>

        {status === "error" && error ? (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-[0.78rem] text-rose-300"
          >
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            {error}
          </p>
        ) : null}

        {status === "saved" ? (
          <p
            role="status"
            className="flex items-start gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2.5 text-[0.78rem] text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Password updated. Other devices have been signed out.
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-colors hover:border-gs-violet/45 hover:bg-gs-violet/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Updating…
            </>
          ) : (
            <>
              <ShieldCheck className="size-4" aria-hidden />
              Update password
            </>
          )}
        </button>
      </form>
    </section>
  );
}
