"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock, Mail } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { BrandLogo } from "@/components/site/primitives";

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-3.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setPending(true);
    const { error: signInError } = await authClient.signIn.email({
      email: email.trim().toLowerCase(),
      password,
    });

    if (signInError) {
      setPending(false);
      setError("Those credentials don't match the owner account.");
      setPassword("");
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-obsidian px-5 py-10">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.22),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(0,168,255,0.12),transparent_55%)]"
      />
      <div aria-hidden className="neon-grid absolute inset-0 opacity-40" />

      <div className="relative w-full max-w-sm">
        <div className="mb-7 flex flex-col items-center text-center">
          <BrandLogo />
          <h1 className="mt-5 font-display text-2xl font-bold tracking-wide text-white">
            Owner sign-in
          </h1>
          <p className="mt-1.5 text-[0.82rem] text-slate-400">
            Staff only. Visitors never see this page.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass rounded-2xl p-5 sm:p-6"
        >
          <div className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500"
                  aria-hidden
                />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="owner@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500"
                  aria-hidden
                />
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Your password"
                  className={inputClass}
                />
              </div>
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
            className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gs-purple to-gs-violet px-5 text-sm font-semibold text-white shadow-[0_10px_34px_-10px_rgba(124,58,237,0.85)] transition-all hover:from-gs-violet hover:to-gs-purple active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <a
          href="/"
          className="mt-5 flex items-center justify-center gap-1.5 text-[0.76rem] text-slate-500 transition-colors hover:text-slate-300"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Back to Gaming Station
        </a>
      </div>
    </main>
  );
}
