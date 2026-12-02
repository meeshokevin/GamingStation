import { Check, Info } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "@/components/site/primitives";

export function Pricing() {
  return (
    <Section
      id="pricing"
      label="Pricing and packages"
      className="border-y border-white/[0.06] bg-midnight/40"
    >
      <Container>
        <SectionHeading
          eyebrow="Pricing & Rentals"
          title={
            <>
              Simple pricing.{" "}
              <span className="text-gradient-gold">No surprises.</span>
            </>
          }
          description="Start at ₹49/hour. Racing, squad and rental plans are quoted on WhatsApp so you only pay for what you actually need."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.pricing.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-5 ${
                plan.highlight
                  ? "border border-gs-violet/50 bg-gradient-to-b from-gs-violet/[0.14] to-gs-purple/[0.04] shadow-[0_24px_70px_-30px_rgba(124,58,237,0.85)]"
                  : "glass card-hover"
              }`}
            >
              {plan.highlight ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gs-gold px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#1a1400] shadow-lg">
                  {plan.badge}
                </span>
              ) : (
                <span className="mb-3 inline-flex w-fit rounded-full border border-white/10 px-2.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {plan.badge}
                </span>
              )}

              <h3
                className={`text-base font-semibold leading-snug text-white ${
                  plan.highlight ? "mt-2" : ""
                }`}
              >
                {plan.name}
              </h3>
              <p className="mt-0.5 text-[0.72rem] text-slate-500">
                {plan.tagline}
              </p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span
                  className={`font-display text-4xl font-bold leading-none ${
                    plan.highlight ? "text-gs-gold" : "text-white"
                  }`}
                >
                  {plan.price}
                </span>
                <span className="text-[0.68rem] font-medium text-slate-400">
                  {plan.unit}
                </span>
              </div>

              <ul className="mt-5 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[0.78rem] leading-snug text-slate-300"
                  >
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-gs-violet"
                      strokeWidth={3}
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <CtaLink
                href={templateUrl(plan.template)}
                variant={plan.highlight ? "gold" : "outline"}
                className="mt-5 w-full px-3 py-2.5 text-[0.78rem]"
              >
                <WhatsAppIcon className="size-4" />
                {plan.cta}
              </CtaLink>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-[0.72rem] leading-relaxed text-slate-500">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          Peak hours, holidays and group bookings may be priced differently.
          The rate confirmed in your WhatsApp chat is final.
        </p>
      </Container>
    </Section>
  );
}
