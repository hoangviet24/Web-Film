"use client";

import Link from "next/link";
import { CheckCircle2, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { DownloadCards } from "@/components/download/download-cards";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import type { GitHubResult, NormalizedRelease } from "@/lib/github/types";

const REQ_ICONS = [WindowsIcon, Cpu, HardDrive, ShieldCheck] as const;

export function DownloadView({
  result,
}: {
  result: GitHubResult<NormalizedRelease>;
}) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].downloadPage;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <section className="border-b border-border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <DownloadCards result={result} />
        </div>
      </section>

      <section className="bg-bg-elevated/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-semibold tracking-tight text-fg-primary">
                {copy.reqTitle}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {copy.reqItems.map((req, idx) => {
                  const Icon = REQ_ICONS[idx] ?? Cpu;
                  return (
                    <div
                      key={req.label}
                      className="rounded-lg border border-border-subtle bg-surface-1 p-4"
                    >
                      <div className="flex items-center gap-2 text-xs text-fg-muted">
                        <Icon className="h-3.5 w-3.5 text-accent-link" />
                        <span>{req.label}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-fg-primary">
                        {req.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-xl font-semibold tracking-tight text-fg-primary">
                {copy.choosingTitle}
              </h2>
              <div className="mt-5 space-y-4 rounded-lg border border-border-subtle bg-surface-1 p-5 text-sm text-fg-secondary">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-link" />
                  <p>
                    {copy.tip1Before}{" "}
                    <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">
                      Get-FileHash &lt;file&gt; -Algorithm SHA256
                    </code>{" "}
                    {copy.tip1After}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-link" />
                  <p>
                    {copy.tip2Before}{" "}
                    <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">
                      portable.mode
                    </code>{" "}
                    {copy.tip2Mid}{" "}
                    <code className="rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">
                      FluentMediaPlayer.exe
                    </code>
                    .
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-link" />
                  <p>
                    {copy.tip3Before}{" "}
                    <Link
                      href="/changelog"
                      className="text-accent-link hover:underline"
                    >
                      {copy.tip3Link}
                    </Link>{" "}
                    {copy.tip3After}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
