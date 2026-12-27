import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { PRODUCT } from "@/lib/constants";
import type { NormalizedRelease } from "@/lib/github/types";

export function DownloadCta({
  latestRelease,
}: {
  latestRelease: NormalizedRelease | null;
}) {
  return (
    <section className="bg-[#111111]/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <div className="rounded-xl border border-white/10 bg-[#161616] px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Your next movie night starts here.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Choose the standard Windows Installer or extract-and-run Portable
              package directly from official GitHub Releases.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/download">
                  <Download className="h-4 w-4" />
                  <span>Get Fluent Media Player</span>
                </Link>
              </Button>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#71717A]">
                <span className="inline-flex items-center gap-1.5">
                  <WindowsIcon className="h-3 w-3 text-[#A1A1AA]" />
                  {PRODUCT.platform}
                </span>
                {latestRelease ? (
                  <span>
                    Latest release:{" "}
                    <strong className="font-medium text-[#A1A1AA]">
                      {latestRelease.version}
                    </strong>
                  </span>
                ) : (
                  <span>Releases hosted on GitHub</span>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
