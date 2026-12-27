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

const EXPERIENCE_ITEMS = [
  {
    icon: Maximize2,
    title: "Video Fullscreen",
    keys: "F / F11",
    description:
      "Borderless Windows 11 cinema mode (DWMWCP_DONOTROUND) with an auto-hiding HUD covering speed, subtitles, loop, screenshot, and chapter markers.",
  },
  {
    icon: MonitorPlay,
    title: "Player Fullscreen",
    keys: "Shift + F",
    description:
      "Expands to a borderless full-screen window while keeping the episode playlist sidebar and playback controls visible.",
  },
  {
    icon: PictureInPicture2,
    title: "Picture-in-Picture",
    keys: "Mini",
    description:
      "Pop playback into an always-on-top resizable Mini Player window and dock it back anytime with one click.",
  },
  {
    icon: Subtitles,
    title: "Subtitle Synchronization",
    keys: "G / H",
    description:
      "Shift subtitle timing in ±100ms increments directly from the keyboard or the subtitle popover, plus drag-and-drop external files.",
  },
  {
    icon: AudioLines,
    title: "Audio Track Selection",
    keys: "Control Bar",
    description:
      "Switch between available embedded audio tracks and cycle embedded subtitle languages with the S key.",
  },
  {
    icon: Gauge,
    title: "Playback Speed Control",
    keys: "[ / ]",
    description:
      "Step playback speed by ±0.25x (0.25x – 4.0x) or pick common presets (0.5x – 2.0x) inside both windowed and fullscreen HUDs.",
  },
  {
    icon: Camera,
    title: "Frame Screenshots",
    keys: "F12",
    description:
      "Capture clean, HUD-free native-resolution PNG frames straight into the application's screenshots folder.",
  },
  {
    icon: Keyboard,
    title: "Keyboard Shortcuts",
    keys: "F1",
    description:
      "Control seeking (J/L, 0–9), volume, loop (R), Fit/Fill aspect ratio (C), and media keys without reaching for the mouse.",
  },
] as const;

export function PlayerExperienceSection() {
  return (
    <section className="border-b border-white/8 bg-[#111111]/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3B9EFF]">
                Player Experience
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Designed for quiet, distraction-free viewing.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Every control stays consistent across windowed mode, Player
                Fullscreen, and Video Fullscreen — with restrained Fluent Dark
                surfaces made for dimly lit rooms.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="self-start md:self-auto"
            >
              <Link href="/features#shortcuts">
                <span>Full shortcuts sheet</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={(idx % 4) * 0.05}>
                <div className="flex h-full flex-col rounded-lg border border-white/8 bg-[#161616] p-5 transition-colors hover:border-white/14">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-white/8 bg-[#202020] text-[#3B9EFF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <kbd className="rounded border border-white/10 bg-[#111111] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                      {item.keys}
                    </kbd>
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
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
