import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  Download,
  HardDrive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WindowsIcon } from "@/components/ui/brand-icons";
import { FadeIn } from "@/components/ui/motion-primitives";
import { PRODUCT } from "@/lib/constants";
import type { NormalizedRelease } from "@/lib/github/types";

export function HeroSection({
  latestRelease,
}: {
  latestRelease: NormalizedRelease | null;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/8">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {latestRelease ? (
                <Link href="/changelog" className="inline-flex">
                  <Badge
                    variant="default"
                    className="hover:border-[#0078D4]/60 hover:bg-[#0078D4]/18"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B9EFF]" />
                    <span>Latest {latestRelease.version}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Badge>
                </Link>
              ) : (
                <Badge variant="secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#71717A]" />
                  <span>Windows Desktop Release</span>
                </Badge>
              )}
              <Badge variant="outline">Rust-powered</Badge>
              <Badge variant="outline">Offline-first</Badge>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-6xl sm:leading-[1.06]">
              Your Personal Cinema.
              <br />
              <span className="text-[#A1A1AA]">Without Compromise.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              A powerful, lightweight movie library and video player built
              entirely with Rust. Your movies, your data, your control.
              Everything stays local.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/download">
                  <Download className="h-4 w-4" />
                  <span>Download for Windows</span>
                </Link>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                asChild
                className="w-full sm:w-auto"
              >
                <Link href="/features">
                  <span>Explore Features</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#71717A]">
              <span className="inline-flex items-center gap-1.5">
                <WindowsIcon className="h-3 w-3 text-[#A1A1AA]" />
                {PRODUCT.platformShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-[#A1A1AA]" />
                Built with Rust &amp; libVLC
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5 text-[#A1A1AA]" />
                Local SQLite database
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Genuine Application Screenshot Showcase */}
        <FadeIn delay={0.2} y={24} className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-5xl rounded-lg border border-white/12 bg-[#161616] p-1.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-2">
            <div className="overflow-hidden rounded-[6px] border border-white/8 bg-[#0D0D0D]">
              <Image
                src="/screenshots/screenshot-1.png"
                alt="Fluent Media Player video playback window with episode playlist sidebar and seekbar hover thumbnail preview"
                width={1200}
                height={816}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[#71717A]">
            Actual application screenshot — playback view with live seekbar
            thumbnail preview and episode playlist sidebar.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
