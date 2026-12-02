import { ArrowUpRight, Gamepad2, Gauge, Home } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  Section,
  SectionHeading,
} from "@/components/site/primitives";

const icons = {
  gamepad: Gamepad2,
  steering: Gauge,
  home: Home,
} as const;

export function Zones() {
  return (
    <Section
      id="experience"
      label="Gaming zones and services"
      className="border-y border-white/[0.06] bg-midnight/40"
    >
      <Container>
        <SectionHeading
          eyebrow="Experience & Setups"
          title={
            <>
              Three ways to{" "}
              <span className="text-gradient">get your game on.</span>
            </>
          }
          description="Pick your setup — a PS5 on the big screen, the Logitech G29 racing rig, or a console at home for the weekend."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {siteConfig.zones.map((zone, index) => {
            const Icon = icons[zone.icon];
            return (
              <article
                key={zone.id}
                className="glass card-hover group relative flex flex-col overflow-hidden rounded-2xl"
              >
                <div
                  aria-hidden
                  className={`h-32 w-full bg-gradient-to-br ${zone.accent} relative`}
                >
                  <div aria-hidden className="neon-grid absolute inset-0 opacity-50" />
                  <span className="absolute bottom-3 left-4 font-display text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/60">
                    {zone.kicker}
                  </span>
                  <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-xl border border-white/15 bg-black/30 text-white backdrop-blur">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span
                    aria-hidden
                    className="absolute bottom-3 right-4 font-display text-3xl font-bold text-white/10"
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {zone.name}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-slate-400">
                    {zone.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {zone.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-[0.78rem] text-slate-300"
                      >
                        <span
                          aria-hidden
                          className="size-1.5 shrink-0 rounded-full bg-gs-violet"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <CtaLink
                    href={templateUrl(zone.template)}
                    variant={zone.id === "ps5" ? "primary" : "outline"}
                    className="mt-5 w-full px-4 py-2.5 text-[0.82rem]"
                  >
                    {zone.cta}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </CtaLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
