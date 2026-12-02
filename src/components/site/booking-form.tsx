"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  type BookingField,
  type BookingInput,
  todayISO,
  validateBooking,
} from "@/lib/booking-schema";
import {
  bookingUrl,
  buildBookingMessage,
  openWhatsApp,
  templateUrl,
} from "@/utils/whatsapp";
import {
  Container,
  Section,
  WhatsAppIcon,
} from "@/components/site/primitives";

const GAME_OPTIONS = [
  "Not sure yet",
  "EA Sports FC 25",
  "WWE 2K25",
  "Forza Horizon 5",
  "Mortal Kombat 1",
  "GTA 6",
  "Gran Turismo 7",
  "Other",
];

const COOLDOWN_MS = 15_000;

const initialValues: BookingInput = {
  name: "",
  phone: "",
  bookingType: siteConfig.bookingTypes[0],
  date: "",
  time: "",
  players: "1",
  game: "",
  company: "",
};

type Status = "idle" | "opening" | "sent" | "error";

const fieldOrder: BookingField[] = [
  "name",
  "phone",
  "bookingType",
  "date",
  "time",
  "players",
  "game",
];

function formatDate(value: string): string {
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: string): string {
  const [hours, minutes] = value.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

const inputClass =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-gs-violet focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-gs-violet/30 sm:text-sm [color-scheme:dark]";

export function BookingForm() {
  const [values, setValues] = useState<BookingInput>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<BookingField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string>("");
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [lastUrls, setLastUrls] = useState<{
    primary: string;
    secondary: string;
  } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (cooldownUntil <= Date.now()) {
      setSecondsLeft(0);
      return;
    }
    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((cooldownUntil - Date.now()) / 1000),
      );
      setSecondsLeft(remaining);
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [cooldownUntil]);

  const update = useCallback(
    (field: BookingField, value: string) => {
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => ({ ...previous, [field]: undefined }));
      setFormError("");
    },
    [],
  );

  function focusFirstError(nextErrors: Partial<Record<BookingField, string>>) {
    const first = fieldOrder.find((field) => nextErrors[field]);
    if (!first) return;
    const element = formRef.current?.querySelector<HTMLElement>(
      `[name="${first}"]`,
    );
    element?.focus();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    // Honeypot: a real user never fills this off-screen field.
    if (values.company && values.company.trim().length > 0) {
      setStatus("sent");
      return;
    }

    const result = validateBooking(values);
    if (!result.success) {
      setErrors(result.errors);
      setStatus("error");
      focusFirstError(result.errors);
      return;
    }

    if (Date.now() < cooldownUntil) {
      setFormError(
        `Please wait ${secondsLeft}s before sending another booking.`,
      );
      return;
    }

    const payload = {
      name: result.data.name,
      phone: result.data.phone,
      bookingType: result.data.bookingType,
      date: formatDate(result.data.date),
      time: formatTime(result.data.time),
      players: result.data.players,
      game: result.data.game || "",
    };

    const primary = bookingUrl(payload);
    const secondary = bookingUrl(payload, { target: "secondary" });
    setLastUrls({ primary, secondary });

    // Re-encode through the central utility so the message is identical to
    // what the user sees previewed, and only allowlisted URLs can open.
    if (!primary.startsWith("https://wa.me/")) {
      setStatus("error");
      setFormError("Something went wrong. Please message us directly.");
      return;
    }

    setStatus("opening");
    const opened = openWhatsApp(primary);
    setCooldownUntil(Date.now() + COOLDOWN_MS);
    setStatus("sent");
    if (!opened) {
      setFormError(
        "Your browser blocked the new tab. Tap the button below to open WhatsApp.",
      );
    }
  }

  const disabled = status === "opening" || secondsLeft > 0;

  return (
    <Section
      id="booking"
      label="Smart booking form"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.16),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(0,168,255,0.1),transparent_55%)]"
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* Copy column */}
          <div className="lg:pt-2">
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.28em] text-gs-violet">
              Reserve Your Slot
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl">
              Lock your slot in{" "}
              <span className="text-gradient">under a minute.</span>
            </h2>
            <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-slate-400">
              Fill this in and we&apos;ll open WhatsApp with a clean, ready-to-send
              booking message. No account, no payment online — just confirm with
              us in chat.
            </p>

            <ol className="mt-7 space-y-4">
              {[
                {
                  title: "Pick your setup",
                  text: "PS5 by the hour, racing wheel, squad session or a home rental.",
                },
                {
                  title: "Send on WhatsApp",
                  text: "Your details are pre-filled — just hit send in the chat.",
                },
                {
                  title: "We confirm your slot",
                  text: "Our team replies with availability and the final rate.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-gs-violet/30 bg-gs-violet/10 font-display text-xs font-bold text-gs-violet">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[0.8rem] leading-relaxed text-slate-400">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-slate-200">
                <Phone className="size-4 text-gs-violet" aria-hidden />
                Prefer to call?
              </p>
              <div className="mt-2.5 flex flex-col gap-1.5">
                <a
                  href={`tel:${siteConfig.contact.primaryTel}`}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  {siteConfig.contact.primaryPhone}{" "}
                  <span className="text-[0.68rem] text-slate-500">(primary)</span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.secondaryTel}`}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  {siteConfig.contact.secondaryPhone}{" "}
                  <span className="text-[0.68rem] text-slate-500">
                    (secondary)
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="glass rounded-2xl p-5 sm:p-7">
            {status === "sent" && lastUrls ? (
              <div
                role="status"
                className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <CheckCircle2 className="size-4" aria-hidden />
                  Booking message ready
                </p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-emerald-100/80">
                  {formError ||
                    "WhatsApp should have opened in a new tab. Send the pre-filled message to confirm your slot."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={lastUrls.primary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#25D366] px-3.5 text-[0.78rem] font-bold text-[#062b14]"
                  >
                    <WhatsAppIcon className="size-4" />
                    Open WhatsApp
                  </a>
                  <a
                    href={lastUrls.secondary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-3.5 text-[0.78rem] font-semibold text-slate-200"
                  >
                    Use backup number
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            ) : null}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-label="PS5 booking form"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Full name <span className="text-gs-violet">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={60}
                    required
                    value={values.name ?? ""}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    placeholder="e.g. Aarav Patel"
                    className={inputClass}
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-[0.72rem] text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Mobile number <span className="text-gs-violet">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={14}
                    required
                    value={values.phone ?? ""}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "error-phone" : undefined}
                    placeholder="10-digit number"
                    className={inputClass}
                  />
                  {errors.phone ? (
                    <p id="error-phone" className="mt-1.5 text-[0.72rem] text-rose-400">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-players"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Players <span className="text-gs-violet">*</span>
                  </label>
                  <select
                    id="booking-players"
                    name="players"
                    value={values.players ?? "1"}
                    onChange={(event) => update("players", event.target.value)}
                    aria-invalid={Boolean(errors.players)}
                    className={inputClass}
                  >
                    <option value="1">1 player</option>
                    <option value="2">2 players</option>
                    <option value="3">3 players</option>
                    <option value="4+">4+ players</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-type"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Booking type <span className="text-gs-violet">*</span>
                  </label>
                  <select
                    id="booking-type"
                    name="bookingType"
                    value={values.bookingType ?? ""}
                    onChange={(event) =>
                      update("bookingType", event.target.value)
                    }
                    aria-invalid={Boolean(errors.bookingType)}
                    className={inputClass}
                  >
                    {siteConfig.bookingTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.bookingType ? (
                    <p className="mt-1.5 text-[0.72rem] text-rose-400">
                      {errors.bookingType}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Preferred date <span className="text-gs-violet">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={todayISO()}
                    required
                    value={values.date ?? ""}
                    onChange={(event) => update("date", event.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? "error-date" : undefined}
                    className={inputClass}
                  />
                  {errors.date ? (
                    <p id="error-date" className="mt-1.5 text-[0.72rem] text-rose-400">
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Preferred time <span className="text-gs-violet">*</span>
                  </label>
                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    required
                    value={values.time ?? ""}
                    onChange={(event) => update("time", event.target.value)}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? "error-time" : undefined}
                    className={inputClass}
                  />
                  {errors.time ? (
                    <p id="error-time" className="mt-1.5 text-[0.72rem] text-rose-400">
                      {errors.time}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-game"
                    className="mb-1.5 block text-[0.78rem] font-medium text-slate-300"
                  >
                    Preferred game{" "}
                    <span className="text-[0.68rem] text-slate-500">
                      (optional)
                    </span>
                  </label>
                  <select
                    id="booking-game"
                    name="game"
                    value={values.game ?? ""}
                    onChange={(event) => update("game", event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Pick a game</option>
                    {GAME_OPTIONS.map((game) => (
                      <option key={game} value={game === "Not sure yet" ? "" : game}>
                        {game}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Honeypot — off-screen (not display:none), hidden from a11y tree */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="booking-company">Company</label>
                <input
                  id="booking-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company ?? ""}
                  onChange={(event) => update("company", event.target.value)}
                />
              </div>

              {formError && status !== "sent" ? (
                <p
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2.5 text-[0.78rem] text-rose-300"
                >
                  <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={disabled}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-[#062b14] shadow-[0_12px_34px_-12px_rgba(37,211,102,0.8)] transition-all hover:bg-[#3ee27b] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "opening" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <WhatsAppIcon className="size-5" />
                )}
                {secondsLeft > 0
                  ? `Please wait ${secondsLeft}s`
                  : status === "opening"
                    ? "Opening WhatsApp…"
                    : "Confirm Booking via WhatsApp"}
              </button>

              <div className="mt-3 flex flex-col items-center gap-1.5 text-center">
                <p className="flex items-center gap-1.5 text-[0.68rem] text-slate-500">
                  <Lock className="size-3" aria-hidden />
                  Your details stay in your browser until you send them.
                </p>
                <p className="flex items-center gap-1.5 text-[0.68rem] text-slate-500">
                  <ShieldCheck className="size-3" aria-hidden />
                  No spam · No online payment · Confirmation in chat
                </p>
              </div>
            </form>

            {/* Live message preview — builds trust that nothing is hidden */}
            <details className="mt-4 rounded-xl border border-white/10 bg-black/20 px-3.5 py-3">
              <summary className="flex cursor-pointer items-center gap-2 text-[0.74rem] font-medium text-slate-400">
                <Clock className="size-3.5" aria-hidden />
                Preview the message we&apos;ll send
              </summary>
              <pre className="mt-2.5 whitespace-pre-wrap font-sans text-[0.72rem] leading-relaxed text-slate-400">
                {buildBookingMessage({
                  name: values.name || "[Name]",
                  phone: values.phone || "[Phone]",
                  bookingType: values.bookingType || "[Service]",
                  date: values.date ? formatDate(values.date) : "[Date]",
                  time: values.time ? formatTime(values.time) : "[Time]",
                  players: values.players || "1",
                  game: values.game || "",
                })}
              </pre>
            </details>
          </div>
        </div>
      </Container>
    </Section>
  );
}
