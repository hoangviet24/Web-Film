"use client";

import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Camera,
  Gauge,
  Keyboard,
  Maximize2,
  MonitorPlay,
  PictureInPicture2,
  Subtitles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const ICONS = [
  Maximize2,
  MonitorPlay,
  PictureInPicture2,
  Subtitles,
  AudioLines,
  Gauge,
  Camera,
  Keyboard,
] as const;

export function PlayerExperienceSection() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].experience;

  return (
    <section className="border-b border-border-subtle bg-bg-elevated/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-link">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg-primary sm:text-4xl">
                {copy.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                {copy.description}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="self-start md:self-auto"
            >
              <Link href="/features#shortcuts">
                <span>{copy.fullSheet}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? Keyboard;
            return (
              <ScrollReveal key={item.title} delay={(idx % 4) * 0.05}>
                <div className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface-1 p-5 transition-colors hover:border-border-strong">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-accent-link">
                      <Icon className="h-4 w-4" />
                    </div>
                    <kbd className="rounded border border-border-subtle bg-bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-secondary">
                      {item.keys}
                    </kbd>
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-fg-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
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
