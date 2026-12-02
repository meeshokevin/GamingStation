import Link from "next/link";
import { Gamepad2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Brand marks                                                         */
/* ------------------------------------------------------------------ */

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="#home"
      aria-label="Gaming Station — home"
      className={cn(
        "group flex shrink-0 items-center gap-2.5 rounded-lg",
        className,
      )}
    >
      <span className="relative grid size-10 place-items-center rounded-xl bg-gradient-to-br from-gs-purple via-gs-violet to-gs-blue shadow-[0_8px_24px_-8px_rgba(124,58,237,0.9)]">
        <Gamepad2 className="size-5 text-white" strokeWidth={2.2} aria-hidden />
        <span className="absolute -inset-1 -z-10 rounded-2xl bg-gs-violet/25 blur-md transition-opacity group-hover:opacity-80" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.08em] text-white">
          GAMING
        </span>
        <span className="font-display text-[0.62rem] font-semibold tracking-[0.34em] text-gs-violet">
          STATION
        </span>
      </span>
    </Link>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.6 2 2.17 6.43 2.17 11.87c0 1.74.45 3.44 1.32 4.94L2 22l5.32-1.4a9.83 9.83 0 0 0 4.71 1.2h.01c5.43 0 9.86-4.43 9.86-9.87A9.82 9.82 0 0 0 12.04 2Zm0 18.06h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.04-.2-.31a8.16 8.16 0 0 1-1.25-4.33c0-4.52 3.68-8.19 8.2-8.19a8.14 8.14 0 0 1 8.19 8.2c0 4.52-3.68 8.18-8.2 8.18Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Layout primitives                                                   */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  label,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn("relative scroll-mt-28 py-16 sm:py-20 lg:py-24", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.28em] text-gs-violet">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-[0.95rem] leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function LocationPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-gs-violet/25 bg-gs-violet/10 px-3.5 py-1.5 text-xs font-medium text-violet-200",
        className,
      )}
    >
      <MapPin className="size-3.5 text-gs-violet" aria-hidden />
      ISKCON Road, V.V. Nagar, Anand
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons (anchor-based: no JS needed, always accessible)             */
/* ------------------------------------------------------------------ */

type Variant = "whatsapp" | "primary" | "gold" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  whatsapp:
    "bg-[#25D366] text-[#062b14] hover:bg-[#3ee27b] shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)]",
  primary:
    "bg-gradient-to-r from-gs-purple to-gs-violet text-white hover:from-gs-violet hover:to-gs-purple shadow-[0_10px_34px_-10px_rgba(124,58,237,0.85)]",
  gold: "bg-gs-gold text-[#1a1400] hover:bg-yellow-300 shadow-[0_10px_30px_-10px_rgba(250,204,21,0.7)]",
  outline:
    "border border-white/15 bg-white/[0.03] text-white hover:border-gs-violet/50 hover:bg-gs-violet/10",
  ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  className,
  external = true,
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
        variants[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
