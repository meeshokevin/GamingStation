"use client";

import { siteConfig } from "@/config/siteConfig";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type PolicyKey = keyof typeof siteConfig.policies;

export function PolicyDialog({
  policy,
  className,
  children,
}: {
  policy: PolicyKey;
  className?: string;
  children?: React.ReactNode;
}) {
  const content = siteConfig.policies[policy];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={className}>
          {children ?? content.title}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] max-w-2xl overflow-y-auto border-white/10 bg-midnight p-0">
        <div className="border-b border-white/10 p-6 pb-4">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold tracking-wide text-white">
              {content.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              {content.updated}
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="space-y-5 px-6 pb-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-sm font-semibold text-slate-200">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-slate-400">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
