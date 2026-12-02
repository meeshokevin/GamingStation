import { Check, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  Container,
  CtaLink,
  InstagramIcon,
  Section,
  SectionHeading,
} from "@/components/site/primitives";

function LoungeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-gs-purple/25 via-transparent to-gs-blue/20 blur-2xl"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#08080f]">
        {/* Wall */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(124,58,237,0.35),transparent_55%)]" />
        <div
          aria-hidden
          className="absolute left-6 right-6 top-8 h-1.5 rounded-full bg-gs-violet/70 shadow-[0_0_28px_10px_rgba(168,85,247,0.55)]"
        />
        <div
          aria-hidden
          className="absolute bottom-1/3 left-8 right-8 h-1 rounded-full bg-gs-blue/60 shadow-[0_0_24px_8px_rgba(0,168,255,0.4)]"
        />

        {/* TV */}
        <div className="absolute left-1/2 top-[26%] w-[72%] -translate-x-1/2 rounded-lg border-2 border-[#1c1c2b] bg-[#04040a] p-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-video overflow-hidden rounded bg-gradient-to-br from-[#2a1150] via-[#0d1b3a] to-[#06121f]">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(250,204,21,0.25),transparent_50%)]"
            />
            <span className="absolute inset-0 grid place-items-center font-display text-[0.55rem] font-bold uppercase tracking-[0.4em] text-white/70">
              PLAY TOGETHER
            </span>
          </div>
        </div>

        {/* Couch */}
        <div className="absolute bottom-0 left-0 right-0 h-[34%] bg-gradient-to-t from-[#0a0912] to-transparent">
          <div className="absolute bottom-0 left-[8%] right-[8%] h-[52%] rounded-t-2xl bg-gradient-to-b from-[#241a3d] to-[#120e20] shadow-inner" />
          <div className="absolute bottom-[34%] left-[12%] h-[24%] w-[26%] rounded-t-xl bg-[#2c2148]" />
          <div className="absolute bottom-[34%] right-[12%] h-[24%] w-[26%] rounded-t-xl bg-[#2c2148]" />
        </div>

        {/* Neon sign */}
        <div className="absolute left-1/2 top-[9%] -translate-x-1/2 rounded-lg border border-gs-violet/50 bg-black/60 px-3 py-1.5 shadow-[0_0_20px_rgba(168,85,247,0.55)] backdrop-blur">
          <p className="whitespace-nowrap font-display text-[0.6rem] font-bold uppercase tracking-[0.24em] text-gs-violet">
            Play • Chill • Repeat
          </p>
        </div>

        {/* Happy gamers chip */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3.5 py-2 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[0.68rem] font-semibold text-slate-200">
            Happy Gamers inside
          </span>
        </div>
      </div>

      <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-white/10 bg-[#0d0d18]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
        <p className="flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-wide text-gs-violet">
          <MapPin className="size-3" aria-hidden /> Find us
        </p>
        <p className="mt-1 text-[0.72rem] text-slate-300">ISKCON Road</p>
      </div>
    </div>
  );
}

export function About() {
  return (
    <Section id="about" label="About Gaming Station">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <LoungeVisual />
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="The Station"
              title={
                <>
                  V.V. Nagar&apos;s home ground for{" "}
                  <span className="text-gradient">next-gen gaming.</span>
                </>
              }
            />

            <div className="mt-5 space-y-4 text-[0.94rem] leading-relaxed text-slate-400">
              <p>
                Gaming Station is the PS5 game zone right on{" "}
                <strong className="font-semibold text-slate-200">
                  ISKCON Road, Vallabh Vidyanagar
                </strong>{" "}
                — built for college squads, casual gamers and hardcore
                competitors in and around Anand.
              </p>
              <p>
                Step into a dark, neon-lit lounge with wall-mounted 55-inch 4K
                TVs, crisp DualSense controllers and couches made for long
                sessions. Our motto is simple:{" "}
                <span className="font-semibold text-gs-violet">
                  Play • Chill • Repeat
                </span>
                . Want the experience at home? That&apos;s{" "}
                <span className="font-semibold text-sky-300">
                  Play • Rent • Enjoy
                </span>
                .
              </p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {[
                "Massive 55-inch 4K screens with neon lounge lighting",
                "DualSense controllers and a full multiplayer games library",
                "Logitech G29 racing rig for force-feedback thrills",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gs-violet/15 text-gs-violet">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[0.9rem] text-slate-300">{item}</span>
                </li>
              ))}
            </ul>

            {/* Instagram community card */}
            <div className="glass mt-7 flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gs-pink via-gs-violet to-gs-blue text-white">
                  <InstagramIcon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {siteConfig.social.instagramHandle}
                  </p>
                  <p className="text-[0.72rem] text-slate-400">
                    Squad nights, new games &amp; offers
                  </p>
                </div>
              </div>
              <CtaLink
                href={siteConfig.social.instagramUrl}
                variant="outline"
                className="min-h-10 shrink-0 px-4 py-2 text-xs"
              >
                <InstagramIcon className="size-4" />
                Follow @gamingstation50
              </CtaLink>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-[0.72rem] text-slate-500">
              <Sparkles className="size-3 text-gs-gold" aria-hidden />
              New games added regularly — ask us for the full list.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
