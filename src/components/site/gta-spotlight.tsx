import { ArrowUpRight, Flame, MonitorPlay, Rocket, Users } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import { Container, CtaLink, WhatsAppIcon } from "@/components/site/primitives";

export function GtaSpotlight() {
  return (
    <section
      id="gta6"
      aria-label="GTA 6 pre-booking"
      className="relative scroll-mt-28 py-10 sm:py-14"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-gs-gold/25 bg-[#0c0912]">
          {/* Backdrop art */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(236,72,153,0.28),transparent_50%),radial-gradient(circle_at_85%_80%,rgba(124,58,237,0.4),transparent_55%),radial-gradient(circle_at_60%_0%,rgba(250,204,21,0.12),transparent_45%)]"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 hidden w-1/2 opacity-[0.07] lg:block"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, #fff 0 2px, transparent 2px 34px)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[13rem] font-bold leading-none text-white/[0.045] sm:text-[18rem]"
          >
            VI
          </div>

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gs-gold px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#1a1400]">
                  <Flame className="size-3" aria-hidden />
                  Limited Priority Slots
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-300">
                  <Rocket className="size-3 text-gs-violet" aria-hidden />
                  Launch Ready
                </span>
              </div>

              <h2 className="mt-4 text-balance font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
                GTA 6 Pre-Booking{" "}
                <span className="text-gradient-gold">Open Now</span>
              </h2>

              <p className="mt-4 max-w-xl text-pretty text-[0.92rem] leading-relaxed text-slate-300/90 sm:text-[0.98rem]">
                Be the first in Vidyanagar to experience Grand Theft Auto VI on
                massive 55-inch screens with full PS5 power. Lock in your
                priority slot early — launch-week slots will go fast.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <CtaLink
                  href={templateUrl("gta6")}
                  variant="gold"
                  className="px-6 py-3.5 text-[0.92rem]"
                >
                  <WhatsAppIcon className="size-5" />
                  Pre-Book GTA 6 on WhatsApp
                </CtaLink>
                <CtaLink
                  href={templateUrl("general")}
                  variant="outline"
                  className="px-5 py-3.5 text-[0.92rem]"
                >
                  Ask for Details
                  <ArrowUpRight className="size-4" aria-hidden />
                </CtaLink>
              </div>
            </div>

            <ul className="grid grid-cols-3 gap-2.5 lg:grid-cols-1">
              {[
                { icon: MonitorPlay, label: "55-inch 4K" },
                { icon: Users, label: "Squad sessions" },
                { icon: Rocket, label: "Priority slot" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center backdrop-blur-sm lg:flex-row lg:gap-3 lg:px-4 lg:text-left"
                >
                  <Icon className="size-5 shrink-0 text-gs-gold" aria-hidden />
                  <span className="text-[0.72rem] font-semibold text-slate-200">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
