import { Flame } from "lucide-react";
import { templateUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/site/primitives";

export function FloatingActions() {
  return (
    <>
      {/* Desktop floating WhatsApp */}
      <a
        href={templateUrl("general")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="group fixed bottom-6 right-6 z-30 hidden size-14 place-items-center rounded-full bg-[#25D366] text-[#062b14] shadow-[0_16px_40px_-12px_rgba(37,211,102,0.9)] transition-transform hover:scale-105 active:scale-95 lg:grid animate-pulse-ring"
      >
        <WhatsAppIcon className="size-7" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-white/10 bg-midnight px-3 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block">
          Book on WhatsApp
        </span>
      </a>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#0a0a13]/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-[1.15fr_0.85fr] gap-2">
          <a
            href={templateUrl("ps5Slot")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-gs-gold px-3 text-[0.82rem] font-bold text-[#1a1400] shadow-[0_8px_24px_-10px_rgba(250,204,21,0.8)] active:scale-[0.99]"
          >
            <Flame className="size-4" aria-hidden />
            Book ₹49/Hr Slot
          </a>
          <a
            href={templateUrl("general")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 text-[0.82rem] font-bold text-[#062b14] active:scale-[0.99]"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
