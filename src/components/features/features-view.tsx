"use client";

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
import { usePreferences } from "@/components/layout/preferences-provider";
import { KEYBOARD_SHORTCUTS_VI, UI_COPY } from "@/lib/i18n/dictionaries";

const GROUP_ICONS = [
  [Library, Layers, Search, Star, FolderSync, FileVideo],
  [
    Maximize2,
    PictureInPicture2,
    Subtitles,
    AudioLines,
    FastForward,
    Bookmark,
    Gauge,
    Camera,
    SunMedium,
  ],
  [History, Database, Trash2, HardDrive, Globe, RefreshCw],
] as const;

export function FeaturesView() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].featuresPage;
  const navCopy = UI_COPY[locale].nav;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      >
        <Button asChild>
          <Link href="/download">
            <Download className="h-4 w-4" />
            <span>{navCopy.downloadWindows}</span>
          </Link>
        </Button>
        <Button variant="secondary" asChild>
          <a href="#shortcuts">
            <Keyboard className="h-4 w-4" />
            <span>{copy.shortcutsBtn}</span>
          </a>
        </Button>
      </PageHeader>

      <section className="border-b border-border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold tracking-tight text-fg-primary sm:text-2xl">
              {copy.galleryTitle}
            </h2>
            <p className="mt-2 text-sm text-fg-secondary">{copy.galleryHint}</p>
          </div>
          <ScreenshotGallery />
        </div>
      </section>

      <section className="border-b border-border-subtle bg-bg-elevated/50">
        <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          {copy.groups.map((group, gIdx) => {
            const icons = GROUP_ICONS[gIdx] ?? [];
            return (
              <div key={group.title}>
                <ScrollReveal>
                  <div className="max-w-2xl">
                    <h2 className="text-2xl font-semibold tracking-tight text-fg-primary">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-sm text-fg-secondary">
                      {group.description}
                    </p>
                  </div>
                </ScrollReveal>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, iIdx) => {
                    const Icon = icons[iIdx] ?? Library;
                    return (
                      <div
                        key={item.title}
                        className="rounded-lg border border-border-subtle bg-surface-1 p-5"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-accent-link">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-4 text-sm font-semibold text-fg-primary">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-b border-border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-6">
              <h2 className="text-lg font-semibold text-fg-primary">
                {copy.videoFormatsTitle}
              </h2>
              <p className="mt-1.5 text-xs text-fg-secondary">
                {copy.videoFormatsNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUPPORTED_VIDEO_FORMATS.map((ext) => (
                  <Badge
                    key={ext}
                    variant="secondary"
                    className="rounded-md font-mono text-xs text-fg-body"
                  >
                    {ext}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-surface-1 p-6">
              <h2 className="text-lg font-semibold text-fg-primary">
                {copy.subtitleFormatsTitle}
              </h2>
              <p className="mt-1.5 text-xs text-fg-secondary">
                {copy.subtitleFormatsNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUPPORTED_SUBTITLE_FORMATS.map((ext) => (
                  <Badge
                    key={ext}
                    variant="secondary"
                    className="rounded-md font-mono text-xs text-fg-body"
                  >
                    {ext}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="shortcuts" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-fg-primary">
              {copy.shortcutsTitle}
            </h2>
            <p className="mt-2 text-sm text-fg-secondary">
              {copy.shortcutsSubtitleBefore}{" "}
              <kbd className="rounded border border-border-strong bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-fg-primary">
                F1
              </kbd>{" "}
              {copy.shortcutsSubtitleAfter}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-border-subtle bg-surface-1">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-bg-subtle">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-fg-secondary">
                    {copy.tableShortcut}
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-fg-secondary">
                    {copy.tableAction}
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-fg-secondary">
                    {copy.tableCategory}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {KEYBOARD_SHORTCUTS.map((entry) => (
                  <tr key={entry.keys} className="hover:bg-surface-hover">
                    <td className="px-5 py-3 font-mono text-xs text-fg-primary whitespace-nowrap">
                      <kbd className="rounded border border-border-strong bg-bg-subtle px-2 py-1">
                        {entry.keys}
                      </kbd>
                    </td>
                    <td className="px-5 py-3 text-fg-body">
                      {locale === "vi"
                        ? (KEYBOARD_SHORTCUTS_VI[entry.keys] ?? entry.action)
                        : entry.action}
                    </td>
                    <td className="px-5 py-3 text-xs text-fg-muted whitespace-nowrap">
                      {copy.categories[entry.category]}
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
