"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  BrandLogo,
  Container,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/site/primitives";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-obsidian/85 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          <BrandLogo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-lg px-2.5 py-2 text-[0.82rem] font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={templateUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-gs-purple to-gs-violet px-4 text-sm font-semibold text-white shadow-[0_8px_28px_-10px_rgba(124,58,237,0.9)] transition-all hover:from-gs-violet hover:to-gs-purple active:scale-[0.98]"
            >
              <WhatsAppIcon className="size-4" />
              Book on WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </Container>
      </header>

      {/* Mobile drawer — rendered outside <header> so the header's backdrop-filter
          (applied when scrolled) can never trap this position:fixed element. */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          inert={!open}
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-gs-violet/20 bg-[#0b0b14] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <BrandLogo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-300 hover:text-white"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[0.95rem] font-medium text-slate-200 transition-colors hover:bg-gs-violet/10 hover:text-white"
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-slate-500" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2.5 border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a
              href={templateUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-bold text-[#062b14]"
            >
              <WhatsAppIcon className="size-4" />
              Book on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${siteConfig.contact.primaryTel}`}
                className="flex min-h-11 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2 text-center"
              >
                <span className="flex items-center gap-1.5 text-[0.68rem] uppercase tracking-wide text-slate-400">
                  <Phone className="size-3" aria-hidden /> Primary
                </span>
                <span className="text-[0.8rem] font-semibold text-white">
                  {siteConfig.contact.primaryPhone}
                </span>
              </a>
              <a
                href={`tel:${siteConfig.contact.secondaryTel}`}
                className="flex min-h-11 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2 text-center"
              >
                <span className="flex items-center gap-1.5 text-[0.68rem] uppercase tracking-wide text-slate-400">
                  <Phone className="size-3" aria-hidden /> Secondary
                </span>
                <span className="text-[0.8rem] font-semibold text-white">
                  {siteConfig.contact.secondaryPhone}
                </span>
              </a>
            </div>
            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 text-sm font-medium text-slate-300"
            >
              <InstagramIcon className="size-4" />
              {siteConfig.social.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
