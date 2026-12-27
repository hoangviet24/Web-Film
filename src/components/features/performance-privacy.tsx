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

const PILLARS = [
  {
    icon: Cpu,
    title: "Built entirely in Rust",
    description:
      "Compiled to a native x64 Windows executable (edition 2021) using egui/eframe with glow rendering and embedded libVLC.",
  },
  {
    icon: Database,
    title: "Local SQLite database",
    description:
      "Stores watch history, favorites, folders, and preferences in WAL-mode SQLite with rolling SHA-256 verified backups.",
  },
  {
    icon: Monitor,
    title: "Native Windows APIs",
    description:
      "Uses Win32 APIs via windows-sys for folder watching, Recycle Bin deletion, display keep-awake, single-instance IPC, and Open With.",
  },
  {
    icon: UserX,
    title: "No mandatory cloud account",
    description:
      "Launch and watch immediately after installing or extracting. No registration, login screen, or subscription required.",
  },
  {
    icon: WifiOff,
    title: "No mandatory online service",
    description:
      "Library scanning, series grouping, OP/ED detection, thumbnails, and playback operate offline without a backend server.",
  },
  {
    icon: FolderLock,
    title: "Local media management",
    description:
      "Your video files stay in their original folders. App-owned logs redact %USERPROFILE%, and network access is used for GitHub updates.",
  },
] as const;

export function PerformancePrivacySection() {
  return (
    <section className="border-b border-white/8">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3B9EFF]">
              Performance &amp; Privacy
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Native architecture. Transparent data handling.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Fluent Media Player keeps core playback and library management
              strictly on your device. Its optional update check connects to
              GitHub Releases over Windows WinHTTP TLS 1.3.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" size="sm" asChild>
                <Link href="/about">
                  <span>Architecture</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/privacy">Privacy details</Link>
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={(idx % 2) * 0.05}>
                  <div className="flex h-full gap-4 rounded-lg border border-white/8 bg-[#161616] p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/8 bg-[#202020] text-[#A1A1AA]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F5F5]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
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
