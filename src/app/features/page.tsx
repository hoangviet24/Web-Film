import type { Metadata } from "next";
import Link from "next/link";
import {
  AudioLines,
  Bookmark,
  Camera,
  Database,
  Download,
  FastForward,
  FileVideo,
  FolderSync,
  Gauge,
  Globe,
  HardDrive,
  History,
  Keyboard,
  Layers,
  Library,
  Maximize2,
  PictureInPicture2,
  RefreshCw,
  Search,
  Star,
  Subtitles,
  SunMedium,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ScreenshotGallery } from "@/components/features/screenshot-gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import {
  KEYBOARD_SHORTCUTS,
  SUPPORTED_SUBTITLE_FORMATS,
  SUPPORTED_VIDEO_FORMATS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Fluent Media Player features: offline series grouping, native libVLC playback, subtitle sync, OP/ED detection, chapter markers, and keyboard shortcuts.",
  alternates: { canonical: "/features" },
};

const FEATURE_GROUPS = [
  {
    title: "Local-First Smart Film Library",
    description:
      "Organize movies and multi-season series entirely offline from your existing Windows folders.",
    items: [
      {
        icon: Library,
        title: "Grid & List Library Views",
        text: "Switch seamlessly between poster cards and compact list rows, topped by a 65% cinematic hero slideshow.",
      },
      {
        icon: Layers,
        title: "Offline Series & Season Grouping",
        text: "Recognizes Show\\SS1, Season 2, OVA folders and S01E05, EP12, Tập 24, Phần 2 filenames automatically.",
      },
      {
        icon: Search,
        title: "Instant Search & Advanced Filters",
        text: "Filter by watch status, format, resolution, and file size. Sort by name, size, duration, date added, or recently watched.",
      },
      {
        icon: Star,
        title: "Favorites Collection",
        text: "Mark favorite movies and episodes from the context menu and browse them in the dedicated Favorites tab.",
      },
      {
        icon: FolderSync,
        title: "Native Win32 Folder Watcher",
        text: "Recursive FindFirstChangeNotificationW monitoring with 650ms debounce reflects added, renamed, or deleted videos.",
      },
      {
        icon: FileVideo,
        title: "Safe Local File Management",
        text: "Rename on disk, hide from library, send to Windows Recycle Bin, reveal in Explorer, and inspect 4-tab video properties.",
      },
    ],
  },
  {
    title: "Cinema-Grade Video Player",
    description:
      "Responsive playback powered by embedded libVLC with consistent controls across every display mode.",
    items: [
      {
        icon: Maximize2,
        title: "Dual Fullscreen Modes",
        text: "Video Fullscreen (F / F11) hides everything except the auto-hiding HUD; Player Fullscreen (Shift + F) retains the playlist.",
      },
      {
        icon: PictureInPicture2,
        title: "Floating Mini Player (PiP)",
        text: "Always-on-top resizable pop-out window with one-click dock-back to the main player viewport.",
      },
      {
        icon: Subtitles,
        title: "Subtitles & Sync Delay",
        text: "Cycle embedded tracks (S), drag-and-drop external subtitle files, and adjust timing by ±100ms (G / H).",
      },
      {
        icon: AudioLines,
        title: "Audio Track Selection",
        text: "Pick alternate embedded audio streams directly from the player control bar.",
      },
      {
        icon: FastForward,
        title: "Smart Skip OP / ED",
        text: "Detects openings and endings offline via container chapters and 2-thread cross-episode audio fingerprinting, preserving post-credits.",
      },
      {
        icon: Bookmark,
        title: "Chapter Markers & Preview",
        text: "Renders chapter notches on both windowed and fullscreen seekbars with 168×94 hover scene thumbnails.",
      },
      {
        icon: Gauge,
        title: "Speed, Loop & Aspect Ratio",
        text: "Adjust playback speed (0.25x – 4.0x), toggle single-episode loop (R), and switch Fit/Fill aspect modes (C).",
      },
      {
        icon: Camera,
        title: "Clean Screenshots (F12)",
        text: "Saves HUD-free native-resolution PNG captures into the app's screenshots folder with an OSD confirmation toast.",
      },
      {
        icon: SunMedium,
        title: "Display Keep-Awake & OSD",
        text: "Uses SetThreadExecutionState during active playback and displays a subtle top-center toast for control changes.",
      },
    ],
  },
  {
    title: "Maintenance, Storage & Reliability",
    description:
      "Built for long-term local libraries with predictable disk usage and zero external database servers.",
    items: [
      {
        icon: History,
        title: "Playback History & Resume",
        text: "Tracks progress for each movie and episode in SQLite so you pick up right where you left off.",
      },
      {
        icon: Database,
        title: "WAL-Mode SQLite Persistence",
        text: "Crash-safe database storing library folders, watch history, favorites, and preferences with SHA-256 verified rolling backups.",
      },
      {
        icon: Trash2,
        title: "Automatic Cache Cleanup",
        text: "Background housekeeper sweeps stale temp WAVs, orphaned thumbnails (60 days / 150 MB cap), and old OP/ED caches (90 days).",
      },
      {
        icon: HardDrive,
        title: "Zero-Allocation Buffering",
        text: "Reuses decoded RGBA frame buffers across frames and opportunistically replaces black thumbnails during live playback.",
      },
      {
        icon: Globe,
        title: "Multilingual System Fonts",
        text: "Uses Windows fallback fonts (Segoe UI, Yu Gothic / Meiryo, Malgun Gothic, Microsoft YaHei, Segoe UI Emoji) for CJK & Vietnamese titles.",
      },
      {
        icon: RefreshCw,
        title: "Built-In GitHub Updater",
        text: "Native WinHTTP TLS 1.3 update checker supporting both Installed and Portable builds directly from GitHub Releases.",
      },
    ],
  },
] as const;

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Everything you need for a local movie library."
        description="Every feature below is documented directly from the official Fluent Media Player Rust repository — no fabricated capabilities or cloud add-ons."
      >
        <Button asChild>
          <Link href="/download">
            <Download className="h-4 w-4" />
            <span>Download for Windows</span>
          </Link>
        </Button>
        <Button variant="secondary" asChild>
          <a href="#shortcuts">
            <Keyboard className="h-4 w-4" />
            <span>Keyboard Shortcuts</span>
          </a>
        </Button>
      </PageHeader>

      {/* Genuine Screenshots */}
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
              Real application screenshots
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Click any screenshot to inspect it at full size.
            </p>
          </div>
          <ScreenshotGallery />
        </div>
      </section>

      {/* Categorized Feature Matrix */}
      <section className="border-b border-white/8 bg-[#111111]/40">
        <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          {FEATURE_GROUPS.map((group) => (
            <div key={group.title}>
              <ScrollReveal>
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {group.description}
                  </p>
                </div>
              </ScrollReveal>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-lg border border-white/8 bg-[#161616] p-5"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-white/8 bg-[#202020] text-[#3B9EFF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-[#F5F5F5]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Formats */}
      <section className="border-b border-white/8">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-white/8 bg-[#161616] p-6">
              <h2 className="text-lg font-semibold text-[#F5F5F5]">
                Supported Video Formats
              </h2>
              <p className="mt-1.5 text-xs text-[#A1A1AA]">
                Configured in <code>src/config/mod.rs</code> and decoded via
                embedded libVLC.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUPPORTED_VIDEO_FORMATS.map((ext) => (
                  <Badge
                    key={ext}
                    variant="secondary"
                    className="rounded-md font-mono text-xs text-[#D4D4D8]"
                  >
                    {ext}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#161616] p-6">
              <h2 className="text-lg font-semibold text-[#F5F5F5]">
                Supported External Subtitle Formats
              </h2>
              <p className="mt-1.5 text-xs text-[#A1A1AA]">
                Load via file picker or drag-and-drop directly onto the video
                canvas.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUPPORTED_SUBTITLE_FORMATS.map((ext) => (
                  <Badge
                    key={ext}
                    variant="secondary"
                    className="rounded-md font-mono text-xs text-[#D4D4D8]"
                  >
                    {ext}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keyboard Shortcuts Reference */}
      <section id="shortcuts" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Keyboard Shortcuts
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Press <kbd className="rounded border border-white/12 bg-[#1C1C1C] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F5]">F1</kbd> inside Fluent Media Player to view this cheat sheet alongside storage and cache settings.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-white/8 bg-[#161616]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/8 bg-[#111111]">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Shortcut
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Action
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Category
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {KEYBOARD_SHORTCUTS.map((entry) => (
                  <tr key={entry.keys} className="hover:bg-white/2">
                    <td className="px-5 py-3 font-mono text-xs text-[#F5F5F5] whitespace-nowrap">
                      <kbd className="rounded border border-white/12 bg-[#111111] px-2 py-1">
                        {entry.keys}
                      </kbd>
                    </td>
                    <td className="px-5 py-3 text-[#D4D4D8]">{entry.action}</td>
                    <td className="px-5 py-3 text-xs text-[#71717A] whitespace-nowrap">
                      {entry.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
