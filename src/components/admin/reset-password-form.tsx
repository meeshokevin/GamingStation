"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { AdminAuthShell } from "@/components/admin/admin-auth-shell";

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm";

type Status = "idle" | "saving" | "saved" | "error";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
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
      setError("The passwords don't match.");
      return;
    }

    setStatus("saving");
    const { error: resetError } = await authClient.resetPassword({
      newPassword: next,
      token,
    });

    if (resetError) {
      setStatus("error");
      setError(
        "This reset link is invalid or has expired. Request a new one and try again.",
      );
      return;
    }

    setStatus("saved");
    setTimeout(() => {
      router.replace("/admin/login");
      router.refresh();
    }, 1600);
  }

  if (!token) {
    return (
      <AdminAuthShell
        title="Invalid reset link"
        subtitle="This link is missing its security token."
        footer={
          <a
            href="/admin/forgot-password"
            className="flex items-center justify-center gap-1.5 text-[0.78rem] font-medium text-gs-violet transition-colors hover:text-gs-violet/80"
          >
            Request a new reset link
          </a>
        }
      >
        <div className="glass rounded-2xl p-6 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-amber-400/10 text-amber-300">
            <ShieldAlert className="size-5" aria-hidden />
          </span>
          <p className="mt-3.5 text-[0.82rem] leading-relaxed text-slate-400">
            Open the link from your most recent reset email, or request a fresh
            one below.
          </p>
        </div>
      </AdminAuthShell>
    );
  }

  return (
    <AdminAuthShell
      title="Set a new password"
      subtitle="Choose a strong password you don't use anywhere else."
      footer={
        <a
          href="/admin/login"
          className="flex items-center justify-center gap-1.5 text-[0.78rem] text-slate-500 transition-colors hover:text-slate-300"
        >
          Back to sign in
        </a>
      }
    >
      {status === "saved" ? (
        <div className="glass rounded-2xl p-6 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
            <CheckCircle2 className="size-5" aria-hidden />
          </span>
          <p
            role="status"
            className="mt-3.5 text-[0.86rem] font-medium text-white"
          >
            Password updated
          </p>
          <p className="mt-1.5 text-[0.78rem] leading-relaxed text-slate-400">
            Taking you to sign in…
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="glass rounded-2xl p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="new-password"
                className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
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
                className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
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
              className="mt-4 flex items-start gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-[0.78rem] text-rose-300"
            >
              <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              <span>
                {error}{" "}
                {error.startsWith("This reset link") ? (
                  <a
                    href="/admin/forgot-password"
                    className="font-medium text-rose-200 underline underline-offset-2"
                  >
                    Request a new link
                  </a>
                ) : null}
              </span>
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gs-purple to-gs-violet px-5 text-sm font-semibold text-white shadow-[0_10px_34px_-10px_rgba(124,58,237,0.85)] transition-all hover:from-gs-violet hover:to-gs-purple active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Updating…
              </>
            ) : (
              <>
                <KeyRound className="size-4" aria-hidden />
                Update password
              </>
            )}
          </button>
        </form>
      )}
    </AdminAuthShell>
  );
}
