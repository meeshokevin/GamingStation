"use client";

import { useState } from "react";
import { AlertCircle, ArrowLeft, Loader2, Mail, MailCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { AdminAuthShell } from "@/components/admin/admin-auth-shell";

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-3.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Enter the owner email address.");
      return;
    }

    setPending(true);
    const { error: requestError } = await authClient.requestPasswordReset({
      email: email.trim().toLowerCase(),
    });
    setPending(false);

    if (requestError) {
      setError(
        requestError.status === 429
          ? "Too many attempts. Wait a minute and try again."
          : "Could not send the email right now. Try again shortly.",
      );
      return;
    }

    // Always report success, whether or not the address exists.
    setSent(true);
  }

  return (
    <AdminAuthShell
      title="Forgot password"
      subtitle="We'll email a secure reset link to the owner address."
      footer={
        <a
          href="/admin/login"
          className="flex items-center justify-center gap-1.5 text-[0.78rem] text-slate-500 transition-colors hover:text-slate-300"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to sign in
        </a>
      }
    >
      {sent ? (
        <div className="glass rounded-2xl p-6 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
            <MailCheck className="size-5" aria-hidden />
          </span>
          <p
            role="status"
            className="mt-3.5 text-[0.86rem] font-medium text-white"
          >
            Check your inbox
          </p>
          <p className="mt-1.5 text-[0.78rem] leading-relaxed text-slate-400">
            If that address belongs to the owner account, a reset link is on its
            way. The link expires in 30 minutes.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setEmail("");
            }}
            className="mt-4 text-[0.78rem] font-medium text-gs-violet transition-colors hover:text-gs-violet/80"
          >
            Use a different address
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="glass rounded-2xl p-5 sm:p-6">
          <label
            htmlFor="reset-email"
            className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
          >
            Owner email
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden
            />
            <input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="username"
              inputMode="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              placeholder="owner@example.com"
              className={inputClass}
            />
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
            className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gs-purple to-gs-violet px-5 text-sm font-semibold text-white shadow-[0_10px_34px_-10px_rgba(124,58,237,0.85)] transition-all hover:from-gs-violet hover:to-gs-purple active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Sending…
              </>
            ) : (
              "Send reset link"
            )}
          </button>
        </form>
      )}
    </AdminAuthShell>
  );
}
