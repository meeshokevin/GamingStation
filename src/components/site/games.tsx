"use client";

import { useMemo, useState } from "react";
import { Gamepad2, MessageCircle, Plus } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { gameUrl, templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  Section,
  SectionHeading,
} from "@/components/site/primitives";

export function Games() {
  const [category, setCategory] = useState<string>("All");

  const games = useMemo(
    () =>
      category === "All"
        ? siteConfig.games
        : siteConfig.games.filter((game) => game.category === category),
    [category],
  );

  return (
    <Section id="games" label="Games collection">
      <Container>
        <SectionHeading
          eyebrow="Games Library"
          title={
            <>
              Big titles. <span className="text-gradient">Bigger screens.</span>
            </>
          }
          description="From open-world blockbusters to racing, football and fighting — pick your game and we'll set up the slot."
        />

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter games by category"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {siteConfig.gameCategories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`min-h-10 rounded-full px-4 text-[0.78rem] font-semibold transition-all ${
                  active
                    ? "bg-gradient-to-r from-gs-purple to-gs-violet text-white shadow-[0_8px_24px_-10px_rgba(124,58,237,0.9)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-gs-violet/40 hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => {
            const isGta = game.short === "GTA 6";
            return (
              <article
                key={game.title}
                className={`glass card-hover group relative flex flex-col overflow-hidden rounded-2xl ${
                  game.featured ? "border-gs-gold/35" : ""
                }`}
              >
                <div
                  className={`relative flex h-36 items-end overflow-hidden bg-gradient-to-br ${game.gradient} p-4`}
                >
                  <div
                    aria-hidden
                    className="neon-grid absolute inset-0 opacity-40"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-1 -top-3 font-display text-[5rem] font-bold leading-none text-white/[0.08]"
                  >
                    {game.short.slice(0, 3).toUpperCase()}
                  </span>
                  <div className="relative">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] ${
                        game.featured
                          ? "bg-gs-gold text-[#1a1400]"
                          : "border border-white/20 bg-black/30 text-white backdrop-blur"
                      }`}
                    >
                      {game.badge}
                    </span>
                    <p className="mt-2 font-display text-2xl font-bold uppercase leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                      {game.short}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[0.95rem] font-semibold leading-snug text-white">
                      {game.title}
                    </h3>
                    <span className="mt-0.5 shrink-0 rounded-md border border-white/10 px-1.5 py-0.5 text-[0.58rem] font-medium uppercase tracking-wide text-slate-400">
                      {game.category}
                    </span>
                  </div>
                  <p className="mt-1.5 flex-1 text-[0.78rem] leading-relaxed text-slate-400">
                    {game.note}
                  </p>

                  <a
                    href={isGta ? templateUrl("gta6") : gameUrl(game.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-[0.78rem] font-semibold text-slate-200 transition-colors hover:border-gs-violet/50 hover:bg-gs-violet/10 hover:text-white"
                  >
                    <Gamepad2 className="size-4" aria-hidden />
                    {isGta ? "Pre-Book GTA 6" : "Play This Game"}
                  </a>
                </div>
              </article>
            );
          })}

          {/* Full list card */}
          <article className="card-hover flex flex-col items-center justify-center rounded-2xl border border-dashed border-gs-violet/30 bg-gs-violet/[0.04] p-6 text-center">
            <span className="grid size-11 place-items-center rounded-xl bg-gs-violet/15 text-gs-violet">
              <Plus className="size-5" aria-hidden />
            </span>
            <h3 className="mt-3 text-base font-semibold text-white">
              New games added regularly
            </h3>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-slate-400">
              Looking for a specific title? Ask us for the full list on
              WhatsApp — we probably have it.
            </p>
            <CtaLink
              href={templateUrl("general")}
              variant="outline"
              className="mt-4 min-h-10 px-4 py-2 text-[0.78rem]"
            >
              <MessageCircle className="size-4" aria-hidden />
              Ask on WhatsApp
            </CtaLink>
          </article>
        </div>
      </Container>
    </Section>
  );
}
