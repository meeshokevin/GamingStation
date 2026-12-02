"use client";

import { useEffect, useState } from "react";
import { Flame, X, Gamepad2 } from "lucide-react";
import { templateUrl } from "@/utils/whatsapp";

const STORAGE_KEY = "gs-announcement-dismissed";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") setVisible(false);
    } catch {
      /* storage can be blocked — keep the bar visible */
    }
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  if (!visible) return null;

  return (
    <div className="relative z-30 overflow-hidden bg-gradient-to-r from-gs-purple via-[#6d28d9] to-[#0b63c5] text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5 py-2.5 sm:px-6">
        <a
          href={templateUrl("gta6")}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 flex-1 items-center justify-center gap-2 text-center text-[0.68rem] font-semibold leading-snug sm:text-xs"
        >
          <Flame className="size-3.5 shrink-0 text-gs-gold" aria-hidden />
          <span className="leading-snug">
            <span className="text-gs-gold">PS5 Gaming Just ₹49/Hour</span>
            <span className="mx-2 text-white/40" aria-hidden>|</span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <Gamepad2 className="size-3.5" aria-hidden /> GTA 6 Pre-Booking
              Open —{" "}
            </span>
            <span className="underline decoration-white/40 underline-offset-4 group-hover:decoration-white">
              Book on WhatsApp
            </span>
          </span>
        </a>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="grid size-7 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
