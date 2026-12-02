import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "@/components/site/primitives";

function ContactCard({
  label,
  phone,
  tel,
  whatsappUrl,
}: {
  label: string;
  phone: string;
  tel: string;
  whatsappUrl: string;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gs-violet">
        {label}
      </p>
      <p className="mt-1.5 font-display text-xl font-bold tracking-wide text-white">
        {phone}
      </p>
      <div className="mt-3 flex gap-2">
        <a
          href={`tel:${tel}`}
          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-[0.76rem] font-semibold text-slate-200 transition-colors hover:border-gs-violet/40 hover:text-white"
        >
          <Phone className="size-3.5" aria-hidden />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#25D366]/15 text-[0.76rem] font-semibold text-[#4ade80] transition-colors hover:bg-[#25D366]/25"
        >
          <WhatsAppIcon className="size-3.5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function LocationContact() {
  return (
    <Section id="location" label="Location and contact">
      <Container>
        <SectionHeading
          eyebrow="Find Us"
          title={
            <>
              Right on{" "}
              <span className="text-gradient">ISKCON Road.</span>
            </>
          }
          description="In the heart of Vallabh Vidyanagar — a short ride from the colleges and the ISKCON temple. Walk in, or message ahead to lock a slot."
        />

        <div className="mt-9 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="glass rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gs-violet/15 text-gs-violet">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Gaming Station
                  </p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-slate-400">
                    {siteConfig.location.street},
                    <br />
                    {siteConfig.location.locality},
                    <br />
                    {siteConfig.location.region}, {siteConfig.location.state}{" "}
                    {siteConfig.location.postalCode}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <ContactCard
                  label="Primary"
                  phone={siteConfig.contact.primaryPhone}
                  tel={siteConfig.contact.primaryTel}
                  whatsappUrl={templateUrl("general")}
                />
                <ContactCard
                  label="Secondary"
                  phone={siteConfig.contact.secondaryPhone}
                  tel={siteConfig.contact.secondaryTel}
                  whatsappUrl={templateUrl("general", { target: "secondary" })}
                />
              </div>

              <p className="mt-4 text-[0.72rem] leading-relaxed text-slate-500">
                Walk-ins welcome. For groups, racing wheel sessions and PS5
                rentals, pre-book on WhatsApp so we can keep a setup ready.
              </p>
            </div>

            <CtaLink
              href={siteConfig.location.directionsUrl}
              variant="primary"
              className="mt-4 w-full px-5 py-3"
            >
              <Navigation className="size-4" aria-hidden />
              Get Directions on Google Maps
              <ArrowUpRight className="size-4" aria-hidden />
            </CtaLink>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-midnight">
            <iframe
              src={siteConfig.location.embedUrl}
              title="Map showing Gaming Station on ISKCON Road, V.V. Nagar, Anand"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[320px] w-full grayscale-[0.25] contrast-[1.05] sm:h-[420px] lg:h-full lg:min-h-[26rem]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/80 to-transparent" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
