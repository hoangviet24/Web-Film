"use client";

import { Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const ICONS = [HardDrive, Cpu, ShieldCheck] as const;

export function PhilosophySection() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].philosophy;

  return (
    <section className="border-b border-border-subtle bg-bg-elevated/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-link">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg-primary sm:text-4xl">
              {copy.title}
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? HardDrive;
            return (
              <ScrollReveal key={item.label} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface-1 p-6 transition-colors hover:border-border-strong">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-accent-link">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-fg-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
