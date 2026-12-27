import type { Metadata } from "next";
import { Archive, ExternalLink, FolderTree, Scale, User } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { PRODUCT } from "@/lib/constants";
import { getRepositoryInfo } from "@/lib/github/releases";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "About Fluent Media Player: an independent Windows desktop media library and video player built with Rust, egui/eframe, libVLC, SQLite, and Windows Native APIs.",
  alternates: { canonical: "/about" },
};

const STACK = [
  {
    name: "Rust (2021 Edition)",
    role: "Core desktop application binary compiled for x86_64-pc-windows-msvc.",
  },
  {
    name: "egui / eframe (0.31)",
    role: "Immediate-mode native UI rendering with glow backend and SVG icon support.",
  },
  {
    name: "libVLC",
    role: "Embedded 64-bit video/audio decoding engine, subtitles, chapters, and tracks.",
  },
  {
    name: "SQLite (rusqlite bundled)",
    role: "Local WAL-mode persistence for watch history, favorites, folders, and settings.",
  },
  {
    name: "Windows Native APIs (windows-sys)",
    role: "Folder watcher, Recycle Bin, display keep-awake, single-instance IPC, media keys, and WinHTTP.",
  },
  {
    name: "PowerShell",
    role: "Build, Portable ZIP packaging, installer automation, and SHA-256 verification scripts.",
  },
  {
    name: "Inno Setup",
    role: "Standard Windows installer packaging with Start Menu and Open With integration.",
  },
] as const;

const MODULES = [
  { path: "src/app/", desc: "Main application state, window orchestration, and event loops" },
  { path: "src/config/", desc: "Execution modes (Installed, Portable, Dev), paths, and supported extensions" },
  { path: "src/database/", desc: "SQLite WAL database schema, queries, and rolling backup logic" },
  { path: "src/filesystem/", desc: "Native Win32 folder watcher and local file operations" },
  { path: "src/history/", desc: "Playback resume history and legacy JSON migration" },
  { path: "src/library/", desc: "Directory scanning and offline series/season parsing" },
  { path: "src/player/", desc: "libVLC wrapper, frame buffering, OP/ED detection, and controls" },
  { path: "src/playlist/", desc: "Episode ordering and active playback queue state" },
  { path: "src/security/", desc: "Path guards, integrity checks, media guards, and privacy redaction" },
  { path: "src/thumbnail/", desc: "Thumbnail extraction, caching, and black-frame self-healing" },
  { path: "src/ui/", desc: "Fluent Dark egui views, hero banner, dialogs, and HUD" },
  { path: "src/updater/", desc: "GitHub Releases update checker and downloader via WinHTTP" },
] as const;

export default async function AboutPage() {
  const repoResult = await getRepositoryInfo();
  const repo = repoResult.ok ? repoResult.data : null;

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An independent Windows media player built for local collections."
        description="Fluent Media Player is an open-source desktop application created to provide a clean, fast, and completely local movie library and playback experience."
      >
        <Button asChild>
          <a href={PRODUCT.repoUrl} target="_blank" rel="noopener noreferrer">
            <GitHubIcon className="h-4 w-4" />
            <span>View Repository</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </PageHeader>

      <section className="border-b border-white/8">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-white/8 bg-[#161616] p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                <User className="h-4 w-4 text-[#3B9EFF]" />
                <span>Attribution</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                Published on GitHub by{" "}
                <a
                  href={PRODUCT.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F5F5F5] underline-offset-4 hover:underline"
                >
                  {PRODUCT.authorHandle}
                </a>
                . <code>Cargo.toml</code> lists the package author metadata as{" "}
                <span className="text-[#D4D4D8]">Fluent Media Player Team</span>.
                This website is strictly informational and does not represent a
                commercial company.
              </p>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#161616] p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                <Scale className="h-4 w-4 text-[#3B9EFF]" />
                <span>License</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                Declared as the{" "}
                <strong className="font-medium text-[#F5F5F5]">
                  MIT License
                </strong>{" "}
                in{" "}
                <a
                  href={PRODUCT.cargoTomlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3B9EFF] hover:underline"
                >
                  Cargo.toml
                </a>{" "}
                and the repository README. UI icons are from Heroicons (MIT);
                media decoding uses libVLC (LGPL).
              </p>
              {repo && !repo.license ? (
                <p className="mt-2 text-xs text-[#71717A]">
                  Note: GitHub repository metadata does not currently detect a
                  standalone root LICENSE file.
                </p>
              ) : null}
            </div>

            <div className="rounded-lg border border-white/8 bg-[#161616] p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                <Archive className="h-4 w-4 text-[#3B9EFF]" />
                <span>Repository Status</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {repo ? (
                  <Badge variant={repo.archived ? "warning" : "success"}>
                    {repo.archived ? "Archived on GitHub" : "Active"}
                  </Badge>
                ) : (
                  <Badge variant="secondary">GitHub Repository</Badge>
                )}
                <Badge variant="outline">{repo?.language ?? "Rust"}</Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                {repo?.archived
                  ? "The source repository is currently marked as archived on GitHub in read-only state. Existing releases remain accessible."
                  : "Source code, build scripts, and release packages are hosted on GitHub."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="border-b border-white/8 bg-[#111111]/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Technology Stack
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Core runtime and packaging dependencies verified from{" "}
              <code className="font-mono text-[#D4D4D8]">Cargo.toml</code>,{" "}
              <code className="font-mono text-[#D4D4D8]">scripts/</code>, and{" "}
              <code className="font-mono text-[#D4D4D8]">installer/</code>.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((item) => (
              <div
                key={item.name}
                className="rounded-lg border border-white/8 bg-[#161616] p-5"
              >
                <h3 className="text-sm font-semibold text-[#F5F5F5]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <FolderTree className="h-5 w-5 text-[#3B9EFF]" />
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Project Architecture
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
            High-level module layout of the desktop application repository at{" "}
            <code className="font-mono text-[#D4D4D8]">
              {PRODUCT.repoOwner}/{PRODUCT.repoName}
            </code>
            .
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((mod) => (
              <div
                key={mod.path}
                className="rounded-md border border-white/8 bg-[#161616] p-4"
              >
                <code className="font-mono text-xs font-medium text-[#6CB8FF]">
                  {mod.path}
                </code>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
