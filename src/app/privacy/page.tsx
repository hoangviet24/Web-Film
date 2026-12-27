import type { Metadata } from "next";
import {
  Database,
  ExternalLink,
  FolderLock,
  Globe,
  ShieldCheck,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PRODUCT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Fluent Media Player handles local data storage, viewing history, log sanitization, and GitHub Releases updater network requests.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    icon: FolderLock,
    title: "Local-first design",
    paragraphs: [
      "Fluent Media Player is designed to organize and play media files stored locally on your Windows PC. Core workflows — folder scanning, series/season parsing, thumbnail generation, OP/ED audio fingerprinting, and video playback — operate locally without requiring a backend server.",
      "The application does not require creating a user account, signing in, or subscribing to a cloud storage service.",
    ],
  },
  {
    icon: Database,
    title: "Where your data is stored",
    paragraphs: [
      "Depending on execution mode (verified in src/config/mod.rs), Fluent Media Player stores its SQLite database (library.db), watch history, favorites, settings, thumbnail cache, and backups in a single local directory:",
    ],
    list: [
      "Installed mode: %APPDATA%\\FluentMediaPlayer\\",
      "Portable mode (when portable.mode exists next to FluentMediaPlayer.exe): ./data/",
      "Development mode (cargo run): ./dev_data/",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Log sanitization & clearing app data",
    paragraphs: [
      "In src/security/privacy.rs, the sanitize_for_log helper redacts your Windows %USERPROFILE% path from logs and diagnostic strings before output.",
      "The clear_application_data helper restricts deletion strictly to application-owned items (library.db*, video_history.json*, thumb_cache/, optional backups/, and *.tmp files) inside the app's data directory and refuses to follow symlinks or remove user video files.",
    ],
  },
  {
    icon: Globe,
    title: "Network access & the GitHub updater",
    paragraphs: [
      "Fluent Media Player is not strictly offline in every scenario because its built-in update checker (src/updater/mod.rs) makes HTTPS requests via native Windows WinHTTP to the GitHub API and GitHub Releases to check for and download newer versions.",
      "The updater requests api.github.com/repos/hoangviet24/Fim-library-rust/releases and downloads selected packages directly from github.com when you initiate an update.",
    ],
  },
  {
    icon: UserX,
    title: "Scope of this privacy summary",
    paragraphs: [
      "This page summarizes behavior verified directly from the public repository documentation and inspected source modules (src/config/mod.rs, src/security/privacy.rs, and src/updater/mod.rs).",
      "No independent third-party security audit is claimed, and users who want to inspect every line of code or verify network behavior may review the public GitHub repository directly.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Transparent about local storage and network access."
        description="Fluent Media Player keeps your library and viewing history on your device. Here is an accurate summary of what stays local and when network access occurs."
      />

      <section>
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <article
                key={section.title}
                className="rounded-lg border border-white/8 bg-[#161616] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/8 bg-[#202020] text-[#3B9EFF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#F5F5F5]">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {"list" in section && section.list ? (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 font-mono text-xs text-[#D4D4D8]">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}

          <div className="rounded-lg border border-white/8 bg-[#111111] p-6 text-sm text-[#A1A1AA]">
            <p className="font-medium text-[#F5F5F5]">Website data note</p>
            <p className="mt-2 leading-relaxed">
              This website fetches public repository and release metadata from
              GitHub&apos;s REST API on the server with caching. Downloading an
              installer or portable ZIP links directly to GitHub&apos;s servers,
              which are governed by GitHub&apos;s own privacy statement.
            </p>
            <a
              href={PRODUCT.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#3B9EFF] hover:underline"
            >
              <span>Inspect the source repository on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
