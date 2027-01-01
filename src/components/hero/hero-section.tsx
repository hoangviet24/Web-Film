"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Cpu, Download, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { FadeIn } from "@/components/ui/motion-primitives";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import { PRODUCT } from "@/lib/constants";
import type { NormalizedRelease } from "@/lib/github/types";

export function HeroSection({
  latestRelease,
}: {
  latestRelease: NormalizedRelease | null;
}) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].hero;

  return (
    <section className="relative overflow-hidden border-b border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {latestRelease ? (
                <Link href="/changelog" className="inline-flex">
                  <Badge
                    variant="default"
                    className="hover:border-accent/60 hover:bg-accent/16"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-link" />
                    <span>
                      {copy.latestPrefix} {latestRelease.version}
                    </span>
                    <ArrowRight className="h-3 w-3" />
                  </Badge>
                </Link>
              ) : (
                <Badge variant="secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-fg-muted" />
                  <span>{copy.fallbackRelease}</span>
                </Badge>
              )}
              <Badge variant="outline">{copy.rustPowered}</Badge>
              <Badge variant="outline">{copy.offlineFirst}</Badge>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-fg-primary sm:text-6xl sm:leading-[1.06]">
              {copy.headlineLine1}
              <br />
              <span className="text-fg-secondary">{copy.headlineLine2}</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {copy.subtext}
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/download">
                  <Download className="h-4 w-4" />
                  <span>{copy.ctaPrimary}</span>
                </Link>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                asChild
                className="w-full sm:w-auto"
              >
                <Link href="/features">
                  <span>{copy.ctaSecondary}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <WindowsIcon className="h-3 w-3 text-fg-secondary" />
                {PRODUCT.platformShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-fg-secondary" />
                {copy.chipRust}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5 text-fg-secondary" />
                {copy.chipSqlite}
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Genuine Application Screenshot Showcase */}
        <FadeIn delay={0.2} y={24} className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-5xl rounded-lg border border-border-strong bg-surface-1 p-1.5 shadow-[var(--shadow-showcase)] sm:p-2">
            <div className="overflow-hidden rounded-[6px] border border-border-subtle bg-[#0D0D0D]">
              <Image
                src="/screenshots/screenshot-1.png"
                alt={copy.screenshotAlt}
                width={1173}
                height={810}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-fg-muted">
            {copy.screenshotCaption}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
