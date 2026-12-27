"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import { PRODUCT } from "@/lib/constants";
import type { NormalizedRelease } from "@/lib/github/types";

export function DownloadCta({
  latestRelease,
}: {
  latestRelease: NormalizedRelease | null;
}) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].cta;

  return (
    <section className="bg-bg-elevated/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <div className="rounded-xl border border-border-subtle bg-surface-1 px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-fg-primary sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-fg-secondary sm:text-base">
              {copy.description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/download">
                  <Download className="h-4 w-4" />
                  <span>{copy.button}</span>
                </Link>
              </Button>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-fg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <WindowsIcon className="h-3 w-3 text-fg-secondary" />
                  {PRODUCT.platform}
                </span>
                {latestRelease ? (
                  <span>
                    {copy.latestRelease}{" "}
                    <strong className="font-medium text-fg-secondary">
                      {latestRelease.version}
                    </strong>
                  </span>
                ) : (
                  <span>{copy.hostedOnGithub}</span>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
