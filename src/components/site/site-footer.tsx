import { ArrowUpRight, MapPin, Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  BrandLogo,
  Container,
  CtaLink,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/site/primitives";
import { PolicyDialog } from "@/components/site/policy-dialog";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#05050a] pb-28 lg:pb-0">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(124,58,237,0.16),transparent_70%)]"
      />

      <Container className="relative">
        {/* Final CTA */}
        <div className="border-b border-white/[0.07] py-12 sm:py-14">
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gs-gold/30 bg-gs-gold/10 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gs-gold">
              <Sparkles className="size-3" aria-hidden />
              ₹49/hour · Walk in or book ahead
            </span>
            <h2 className="max-w-2xl text-balance font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Your squad&apos;s next{" "}
              <span className="text-gradient-gold">game night</span> starts here.
            </h2>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <CtaLink
                href={templateUrl("ps5Slot")}
                variant="whatsapp"
                className="px-6 py-3.5"
              >
                <WhatsAppIcon className="size-5" />
                Book ₹49/Hr Slot
              </CtaLink>
              <CtaLink
                href={`tel:${siteConfig.contact.primaryTel}`}
                external={false}
                variant="outline"
                className="px-6 py-3.5"
              >
                <Phone className="size-4" aria-hidden />
                Call {siteConfig.contact.primaryPhone}
              </CtaLink>
            </div>
          </div>
        </div>

        {/* Footer body */}
        <div className="grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <BrandLogo />
            <p className="mt-3 max-w-xs text-[0.8rem] leading-relaxed text-slate-400">
              {siteConfig.brand.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-[0.72rem] font-medium text-slate-300 transition-colors hover:border-gs-violet/40 hover:text-white"
              >
                <InstagramIcon className="size-3.5" />
                {siteConfig.social.instagramHandle}
              </a>
              <a
                href={templateUrl("general")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-[0.72rem] font-medium text-slate-300 transition-colors hover:border-[#25D366]/40 hover:text-white"
              >
                <WhatsAppIcon className="size-3.5 text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Explore">
            <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Explore
            </p>
            <ul className="mt-3 space-y-2">
              {siteConfig.nav.slice(1).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Book
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={templateUrl("ps5Slot")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  ₹49/Hr PS5 Slot
                </a>
              </li>
              <li>
                <a
                  href={templateUrl("racing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  Racing Wheel
                </a>
              </li>
              <li>
                <a
                  href={templateUrl("rental")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  PS5 Home Rental
                </a>
              </li>
              <li>
                <a
                  href={templateUrl("gta6")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  GTA 6 Pre-Booking
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Visit
            </p>
            <ul className="mt-3 space-y-2.5">
              <li className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-slate-400">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-gs-violet" aria-hidden />
                {siteConfig.location.street}, {siteConfig.location.locality},{" "}
                {siteConfig.location.region} {siteConfig.location.postalCode}
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.primaryTel}`}
                  className="flex items-center gap-2 text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="size-3.5 text-gs-violet" aria-hidden />
                  {siteConfig.contact.primaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.secondaryTel}`}
                  className="flex items-center gap-2 text-[0.8rem] text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="size-3.5 text-gs-violet" aria-hidden />
                  {siteConfig.contact.secondaryPhone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.78rem] font-medium text-gs-violet hover:text-gs-violet/80"
                >
                  Get directions
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-5 sm:flex-row">
          <p className="text-[0.7rem] text-slate-500">
            © {year} Gaming Station. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <PolicyDialog
              policy="privacy"
              className="text-[0.7rem] text-slate-500 transition-colors hover:text-slate-300"
            />
            <span aria-hidden className="text-slate-700">
              ·
            </span>
            <PolicyDialog
              policy="terms"
              className="text-[0.7rem] text-slate-500 transition-colors hover:text-slate-300"
            >
              Terms &amp; Rental Policy
            </PolicyDialog>
          </div>
        </div>
      </Container>
    </footer>
  );
}
