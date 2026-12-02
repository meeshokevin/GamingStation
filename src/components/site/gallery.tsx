import {
  Clock,
  Gamepad2,
  Gauge,
  Home,
  MonitorPlay,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  Container,
  CtaLink,
  InstagramIcon,
  Section,
  SectionHeading,
} from "@/components/site/primitives";

const tiles = [
  {
    title: "The neon lounge",
    caption: "Ambient blue & purple LED walls",
    icon: Gamepad2,
    gradient:
      "from-[#2a1150] via-[#131a3d] to-[#07070d]",
    span: "aspect-[4/3]",
  },
  {
    title: "55-inch 4K",
    caption: "Wall-mounted, every seat a front row",
    icon: MonitorPlay,
    gradient: "from-[#0b2a4a] via-[#0c1630] to-[#07070d]",
    span: "aspect-[4/3]",
  },
  {
    title: "Logitech G29",
    caption: "Force feedback on the racing rig",
    icon: Gauge,
    gradient: "from-[#3a1a10] via-[#221016] to-[#07070d]",
    span: "aspect-[4/3]",
  },
  {
    title: "Happy Gamers",
    caption: "Squad nights, every week",
    icon: Users,
    gradient: "from-[#2c0f3d] via-[#1a1030] to-[#07070d]",
    span: "aspect-[4/3]",
  },
  {
    title: "PS5 Rentals",
    caption: "Take the console home for the weekend",
    icon: Home,
    gradient: "from-[#2a0f2c] via-[#1c1024] to-[#07070d]",
    span: "aspect-[4/3]",
  },
  {
    title: "ISKCON Road",
    caption: "Find the station in V.V. Nagar",
    icon: Store,
    gradient: "from-[#0d2f2a] via-[#0c1f22] to-[#07070d]",
    span: "aspect-[4/3]",
  },
];

export function Gallery() {
  return (
    <Section id="gallery" label="Instagram gallery and community">
      <Container>
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Happy Gamers"
            title={
              <>
                Inside the{" "}
                <span className="text-gradient">station.</span>
              </>
            }
            description="The neon room, the big screens, the racing rig and the squad nights — follow the feed for the latest drops."
            className="max-w-xl"
          />
          <CtaLink
            href={siteConfig.social.instagramUrl}
            variant="outline"
            className="min-h-11 shrink-0 px-4 py-2.5 text-[0.8rem]"
          >
            <InstagramIcon className="size-4" />
            Follow {siteConfig.social.instagramHandle}
          </CtaLink>
        </div>

        {/* Gallery grid */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {tiles.map((tile, index) => {
            const Icon = tile.icon;
            return (
              <a
                key={tile.title}
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${tile.gradient} ${tile.span}`}
              >
                <div aria-hidden className="neon-grid absolute inset-0 opacity-40" />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(168,85,247,0.22),transparent_60%)]"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <Icon
                    className="mb-3 size-6 text-white/50 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden
                  />
                  <p className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
                    {tile.title}
                  </p>
                  <p className="mt-0.5 text-[0.7rem] leading-snug text-slate-400">
                    {tile.caption}
                  </p>
                </div>
                <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-black/40 text-white/80 backdrop-blur transition-colors group-hover:bg-gs-violet group-hover:text-white">
                  <InstagramIcon className="size-3.5" />
                </span>
                <span className="sr-only">
                  Open Gaming Station post {index + 1} on Instagram
                </span>
              </a>
            );
          })}
        </div>

        {/* Real reviews when available, otherwise honest expectation cards */}
        <div className="mt-10 grid gap-3.5 sm:grid-cols-3">
          {siteConfig.testimonials.length > 0
            ? siteConfig.testimonials.map((item) => (
                <figure
                  key={`${item.author}-${item.quote}`}
                  className="glass card-hover flex h-full flex-col rounded-2xl p-5"
                >
                  <blockquote className="flex-1 text-[0.86rem] leading-relaxed text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 border-t border-white/5 pt-3.5">
                    <p className="text-[0.76rem] font-semibold text-white">
                      {item.author}
                    </p>
                    <p className="text-[0.66rem] text-slate-500">
                      {item.detail}
                    </p>
                  </figcaption>
                </figure>
              ))
            : [
                {
                  icon: Clock,
                  title: "Book in a minute",
                  text: "Pick a slot, send the pre-filled WhatsApp message, and we confirm availability in chat.",
                },
                {
                  icon: Users,
                  title: "Built for squads",
                  text: "Extra controllers and group slots for FC 25, WWE 2K25 and Mortal Kombat nights.",
                },
                {
                  icon: Sparkles,
                  title: "GTA 6 priority",
                  text: "Pre-book early and you're first in line when the biggest launch of the year lands.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="glass card-hover flex h-full flex-col rounded-2xl p-5"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-gs-violet/15 text-gs-violet">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-slate-400">
                    {text}
                  </p>
                </article>
              ))}
        </div>
      </Container>
    </Section>
  );
}
