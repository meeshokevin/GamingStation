import { ArrowRight, Gamepad2, Gauge, MonitorPlay, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  LocationPill,
  WhatsAppIcon,
} from "@/components/site/primitives";

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[3rem] bg-gradient-to-tr from-gs-purple/30 via-gs-blue/10 to-gs-pink/20 blur-3xl"
      />

      {/* Floating price badge */}
      <div className="absolute -top-4 right-2 z-20 animate-float-soft rounded-2xl border border-gs-gold/40 bg-[#1a1400]/90 px-4 py-2.5 text-center shadow-[0_16px_40px_-16px_rgba(250,204,21,0.8)] backdrop-blur">
        <p className="font-display text-2xl font-bold leading-none text-gs-gold">
          ₹49
        </p>
        <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-amber-200/80">
          per hour
        </p>
      </div>

      {/* TV frame */}
      <div className="relative rounded-[1.4rem] border border-white/15 bg-gradient-to-b from-[#1b1b29] to-[#0a0a12] p-2 shadow-[0_40px_100px_-30px_rgba(124,58,237,0.65)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#05050a]">
          {/* Neon backlight */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,168,255,0.35),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(168,85,247,0.45),transparent_55%)]"
          />
          <div aria-hidden className="neon-grid absolute inset-0 opacity-60" />

          <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.45em] text-sky-300/80">
              Now Loading
            </p>
            <p className="mt-2 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white drop-shadow-[0_2px_20px_rgba(168,85,247,0.9)] sm:text-5xl">
              GTA <span className="text-gs-gold">VI</span>
            </p>
            <p className="mt-3 rounded-full border border-gs-gold/40 bg-gs-gold/10 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gs-gold">
              Pre-Booking Open
            </p>
          </div>

          {/* Screen reflections */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent"
          />
        </div>
        {/* TV stand hint */}
        <div
          aria-hidden
          className="mx-auto mt-1.5 h-1 w-1/3 rounded-full bg-white/10"
        />
      </div>

      {/* Racing wheel card */}
      <div className="absolute -bottom-7 -left-3 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d0d18]/95 px-3.5 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:-left-6">
        <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-gs-blue/30 to-gs-purple/30 text-sky-300">
          <Gauge className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-[0.78rem] font-semibold text-white">
            Logitech G29
          </p>
          <p className="text-[0.66rem] text-slate-400">
            Force-feedback racing sim
          </p>
        </div>
      </div>

      {/* Screen size card */}
      <div className="absolute -right-2 bottom-10 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0d0d18]/95 px-3 py-2 shadow-xl backdrop-blur sm:flex">
        <MonitorPlay className="size-4 text-gs-violet" aria-hidden />
        <span className="text-[0.72rem] font-semibold text-slate-200">
          55&quot; 4K
        </span>
      </div>

      <Gamepad2
        aria-hidden
        className="absolute -right-5 -top-8 size-16 rotate-12 text-gs-violet/25"
        strokeWidth={1}
      />
    </div>
  );
}

const marqueeGames = [
  "GTA 6",
  "Forza Horizon 5",
  "EA Sports FC 25",
  "WWE 2K25",
  "Mortal Kombat 1",
  "Gran Turismo 7",
  "Call of Duty",
  "Spider-Man 2",
];

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Gaming Station hero"
      className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      <div aria-hidden className="hero-glow absolute inset-0 -z-10" />
      <div aria-hidden className="neon-grid absolute inset-0 -z-10 opacity-70" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <LocationPill />

            <h1 className="mt-5 text-balance font-display text-[2.6rem] font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]">
              Play. Chill.{" "}
              <span className="text-gradient-gold">Repeat.</span>
              <span className="mt-3 block text-[1.35rem] font-semibold normal-case leading-snug tracking-normal text-slate-200 sm:text-2xl lg:text-[1.65rem]">
                Next-gen PS5 gaming at just{" "}
                <span className="whitespace-nowrap text-gs-gold">₹49/hour.</span>
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-slate-400 sm:text-base lg:mx-0">
              Experience PS5 on massive 55-inch 4K screens, dominate the track
              with our Logitech G29 racing wheel, or rent a PS5 for home.
              V.V. Nagar&apos;s ultimate game zone — right on ISKCON Road.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <CtaLink
                href={templateUrl("ps5Slot")}
                variant="whatsapp"
                className="w-full px-6 py-3.5 text-[0.95rem] sm:w-auto"
              >
                <WhatsAppIcon className="size-5" />
                Book a Slot on WhatsApp
              </CtaLink>
              <CtaLink
                href="#gta6"
                external={false}
                variant="gold"
                className="w-full px-6 py-3.5 text-[0.95rem] sm:w-auto"
              >
                <Sparkles className="size-4" />
                Pre-Book GTA 6
                <ArrowRight className="size-4" aria-hidden />
              </CtaLink>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Walk-ins welcome · Squad friendly · Instant confirmation on
              WhatsApp
            </p>
          </div>

          <HeroVisual />
        </div>

        {/* Trust strip */}
        <div className="mt-16 grid grid-cols-2 gap-2.5 sm:mt-20 sm:grid-cols-4 sm:gap-3">
          {siteConfig.trustStrip.map((item) => (
            <div
              key={item.label}
              className="glass card-hover rounded-xl px-4 py-3.5 text-center sm:text-left"
            >
              <p className="font-display text-lg font-bold leading-none text-white sm:text-xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* Games marquee — reinforces the library without extra clicks */}
      <div className="relative mt-12 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3">
        <div className="flex w-max animate-marquee items-center gap-8">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-8"
            >
              {marqueeGames.map((game) => (
                <li
                  key={`${copy}-${game}`}
                  className="flex items-center gap-8 whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.22em] text-slate-500"
                >
                  {game}
                  <span className="size-1 rounded-full bg-gs-violet/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
