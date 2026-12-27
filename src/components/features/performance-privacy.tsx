"use client";

import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Database,
  FolderLock,
  Monitor,
  UserX,
  WifiOff,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const ICONS = [Cpu, Database, Monitor, UserX, WifiOff, FolderLock] as const;

export function PerformancePrivacySection() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].perfPrivacy;

  return (
    <section className="border-b border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-link">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg-primary sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
              {copy.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" size="sm" asChild>
                <Link href="/about">
                  <span>{copy.archBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/privacy">{copy.privacyBtn}</Link>
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {copy.pillars.map((item, idx) => {
              const Icon = ICONS[idx] ?? Cpu;
              return (
                <ScrollReveal key={item.title} delay={(idx % 2) * 0.05}>
                  <div className="flex h-full gap-4 rounded-lg border border-border-subtle bg-surface-1 p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-fg-secondary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-fg-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
