import { BrandLogo } from "@/components/site/primitives";

/**
 * Shared frame for every owner-only auth screen (sign in, forgot password,
 * reset password). Keeps the three pages visually identical and the
 * background treatment in one place.
 */
export function AdminAuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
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
            {title}
          </h1>
          <p className="mt-1.5 text-[0.82rem] text-slate-400">{subtitle}</p>
        </div>

        {children}

        {footer ? <div className="mt-5">{footer}</div> : null}
      </div>
    </main>
  );
}
