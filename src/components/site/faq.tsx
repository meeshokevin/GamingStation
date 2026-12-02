"use client";

import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { templateUrl } from "@/utils/whatsapp";
import {
  Container,
  CtaLink,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "@/components/site/primitives";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="faq"
      label="Frequently asked questions"
      className="border-y border-white/[0.06] bg-midnight/40"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Good to <span className="text-gradient">know.</span>
                </>
              }
              description="Quick answers on pricing, rentals, walk-ins and GTA 6 pre-booking."
            />

            <div className="glass mt-6 rounded-2xl p-5">
              <MessageCircleQuestion
                className="size-6 text-gs-violet"
                aria-hidden
              />
              <p className="mt-2.5 text-sm font-semibold text-white">
                Still have a question?
              </p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-slate-400">
                Message us and we&apos;ll reply with availability, rates and
                directions.
              </p>
              <CtaLink
                href={templateUrl("general")}
                variant="whatsapp"
                className="mt-4 w-full px-4 py-2.5 text-[0.8rem]"
              >
                <WhatsAppIcon className="size-4" />
                Ask on WhatsApp
              </CtaLink>
            </div>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {siteConfig.faqs.map((faq, index) => {
              const isOpen = open === index;
              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white"
                    >
                      <span className="text-[0.9rem] font-medium text-slate-200">
                        {faq.q}
                      </span>
                      <ChevronDown
                        aria-hidden
                        className={`size-4 shrink-0 text-gs-violet transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!isOpen}
                    className="pb-4 pr-8 text-[0.84rem] leading-relaxed text-slate-400"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
