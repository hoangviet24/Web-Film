import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Database,
  FastForward,
  FolderSync,
  History,
  Layers,
  Library,
  PictureInPicture2,
  Play,
  RefreshCw,
  Search,
  Star,
  Subtitles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/motion-primitives";

const SPOTLIGHT_ROWS = [
  {
    eyebrow: "Library Management",
    title: "Built for local movie and series collections",
    description:
      "Add one or more folders on your PC and Fluent Media Player organizes standalone films and multi-season series automatically. Drop a folder directly onto the welcome screen to get started immediately.",
    image: "/screenshots/library-hero.png",
    imageAlt:
      "Fluent Media Player welcome screen showing drag-and-drop folder selection and recently watched resume card",
    caption: "Actual application screenshot — Welcome & Continue Watching view.",
    features: [
      {
        icon: Library,
        title: "Smart Movie Library",
        description:
          "Browse local collections in Grid or List views with a 65% cinematic hero slideshow and resume progress bars.",
      },
      {
        icon: Layers,
        title: "Series and Season Grouping",
        description:
          "Parses folder structures (Season 2, SS1, OVA) and filenames (S01E05, EP12, Tập 24) offline into series cards.",
      },
      {
        icon: Search,
        title: "Advanced Search and Filtering",
        description:
          "Filter by watch status, format, resolution, and file size, or sort by name, duration, date added, and recently watched.",
      },
      {
        icon: Star,
        title: "Favorites",
        description:
          "Pin favorite movies and episodes from the context menu and access them in the dedicated Favorites tab.",
      },
    ],
  },
  {
    eyebrow: "Playback Engine",
    title: "Smooth native playback with effortless multitasking",
    description:
      "Powered by an embedded libVLC runtime, Fluent Media Player handles common video containers, subtitles, and audio tracks without extra codecs. Pop the video into an always-on-top Mini Player whenever you need to work alongside it.",
    image: "/screenshots/screenshot-2.png",
    imageAlt:
      "Fluent Media Player floating Mini Player window hovering over the main application interface",
    caption: "Actual application screenshot — Pop-out Mini Player (PiP) mode.",
    features: [
      {
        icon: Play,
        title: "Native Video Playback",
        description:
          "Direct libVLC decoding with zero-allocation ping-pong RGBA frame buffering and Windows display keep-awake.",
      },
      {
        icon: Subtitles,
        title: "Subtitle and Audio Track Management",
        description:
          "Cycle embedded tracks, drag-and-drop external subtitles (.srt, .ass, .ssa, .vtt), and fine-tune sync delay.",
      },
      {
        icon: PictureInPicture2,
        title: "Floating Mini Player",
        description:
          "Always-on-top resizable pop-out viewport with one-click dock-back to return video to the main window.",
      },
      {
        icon: Bookmark,
        title: "Chapter Markers",
        description:
          "Displays container chapter notches on both windowed and fullscreen seekbars with 168×94 hover thumbnails.",
      },
    ],
  },
  {
    eyebrow: "Automation & Windows Integration",
    title: "Maintains itself quietly on your PC",
    description:
      "Native Win32 folder watching picks up new downloads automatically, Windows Explorer Open With launches videos straight into playback, and offline audio fingerprinting identifies opening and ending segments across episodes.",
    image: "/screenshots/screenshot-3.png",
    imageAlt:
      "Windows 11 File Explorer Open With context menu displaying Fluent Media Player",
    caption: "Actual screenshot — Windows 11 Open With integration.",
    features: [
      {
        icon: FolderSync,
        title: "Automatic Folder Monitoring",
        description:
          "Zero-dependency Win32 recursive watcher (FindFirstChangeNotificationW) with 650ms debounce for instant updates.",
      },
      {
        icon: FastForward,
        title: "Opening and Ending Detection",
        description:
          "Combines container chapters and parallel cross-episode audio fingerprinting 100% offline, preserving post-credits scenes.",
      },
      {
        icon: History,
        title: "Playback History",
        description:
          "Resumes movies and episodes right where you paused with per-item progress tracking stored locally.",
      },
      {
        icon: Trash2,
        title: "Automatic Cache Cleanup",
        description:
          "Background housekeeper trims stale temp files, expired thumbnails (60 days / 150 MB cap), and old OP/ED caches.",
      },
      {
        icon: Database,
        title: "SQLite Persistence",
        description:
          "WAL-mode SQLite stores history, favorites, folders, and settings with SHA-256 verified rolling backups.",
      },
      {
        icon: RefreshCw,
        title: "GitHub-based Self-Updater",
        description:
          "Checks GitHub Releases over native WinHTTP TLS 1.3 and updates both Installer and Portable builds on demand.",
      },
    ],
  },
] as const;

export function FeatureShowcase() {
  return (
    <section className="border-b border-white/8">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3B9EFF]">
                Feature Showcase
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Thoughtfully engineered from library scan to final credits.
              </h2>
            </div>
            <Button variant="outline" size="sm" asChild className="self-start md:self-auto">
              <Link href="/features">
                <span>View all features</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-16 space-y-24">
          {SPOTLIGHT_ROWS.map((row, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={row.eyebrow}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <ScrollReveal
                  className={
                    isReversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                  }
                >
                  <figure>
                    <div className="overflow-hidden rounded-lg border border-white/10 bg-[#161616] p-1.5">
                      <div className="overflow-hidden rounded-[6px] border border-white/8 bg-[#0D0D0D]">
                        <Image
                          src={row.image}
                          alt={row.imageAlt}
                          width={1200}
                          height={800}
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="h-auto w-full object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-2.5 text-xs text-[#71717A]">
                      {row.caption}
                    </figcaption>
                  </figure>
                </ScrollReveal>

                <ScrollReveal
                  delay={0.08}
                  className={
                    isReversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
                  }
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#71717A]">
                    {row.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                    {row.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {row.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {row.features.map((feature) => {
                      const Icon = feature.icon;
                      return (
                        <div
                          key={feature.title}
                          className="rounded-md border border-white/8 bg-[#161616] p-4"
                        >
                          <div className="flex items-center gap-2 text-[#F5F5F5]">
                            <Icon className="h-4 w-4 shrink-0 text-[#3B9EFF]" />
                            <h4 className="text-sm font-medium">
                              {feature.title}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                            {feature.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
