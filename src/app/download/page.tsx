import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { DownloadCards } from "@/components/download/download-cards";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { PRODUCT } from "@/lib/constants";
import { getLatestRelease } from "@/lib/github/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download Fluent Media Player for Windows 10/11 x64 directly from official GitHub Releases. Choose Installer or Portable ZIP with verified file sizes and checksums.",
  alternates: { canonical: "/download" },
};

const REQUIREMENTS = [
  {
    icon: WindowsIcon,
    label: "Operating System",
    value: PRODUCT.platform,
  },
  {
    icon: Cpu,
    label: "Architecture",
    value: "64-bit (x86_64)",
  },
  {
    icon: HardDrive,
    label: "Runtime Included",
    value: "Embedded libVLC (no external codecs needed)",
  },
  {
    icon: ShieldCheck,
    label: "Integrity",
    value: "Direct HTTPS download from GitHub Releases",
  },
] as const;

export default async function DownloadPage() {
  const latestResult = await getLatestRelease();

  return (
    <>
      <PageHeader
        eyebrow="Download"
        title="Get Fluent Media Player for Windows."
        description="Release metadata, file sizes, SHA-256 checksums, and download links are fetched dynamically from the official GitHub Releases API."
      />

      <section className="border-b border-white/8">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <DownloadCards result={latestResult} />
        </div>
      </section>

      <section className="bg-[#111111]/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                System Requirements
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {REQUIREMENTS.map((req) => {
                  const Icon = req.icon;
                  return (
                    <div
                      key={req.label}
                      className="rounded-lg border border-white/8 bg-[#161616] p-4"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#71717A]">
                        <Icon className="h-3.5 w-3.5 text-[#3B9EFF]" />
                        <span>{req.label}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#F5F5F5]">
                        {req.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                Choosing a package
              </h2>
              <div className="mt-5 space-y-4 rounded-lg border border-white/8 bg-[#161616] p-5 text-sm text-[#A1A1AA]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B9EFF]" />
                  <p>
                    Verify downloads in PowerShell using{" "}
                    <code className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                      Get-FileHash &lt;file&gt; -Algorithm SHA256
                    </code>{" "}
                    when checksums are published in the release notes.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B9EFF]" />
                  <p>
                    Portable mode activates automatically when{" "}
                    <code className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                      portable.mode
                    </code>{" "}
                    sits beside{" "}
                    <code className="rounded bg-[#111111] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">
                      FluentMediaPlayer.exe
                    </code>
                    .
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B9EFF]" />
                  <p>
                    Review what changed in the latest version on the{" "}
                    <Link
                      href="/changelog"
                      className="text-[#3B9EFF] hover:underline"
                    >
                      Changelog
                    </Link>{" "}
                    page.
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
