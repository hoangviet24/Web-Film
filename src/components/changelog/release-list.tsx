"use client";

import { format } from "date-fns";
import { enUS, vi as viLocale } from "date-fns/locale";
import { Calendar, ExternalLink, Package, ShieldAlert, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCT } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import type { GitHubResult, NormalizedRelease } from "@/lib/github/types";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import { MarkdownNotes } from "./markdown-notes";

function formatReleaseDate(
  value: string | null,
  locale: "en" | "vi",
  fallback: string,
): string {
  if (!value) return fallback;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return locale === "vi"
    ? format(parsed, "d MMMM, yyyy", { locale: viLocale })
    : format(parsed, "MMMM d, yyyy", { locale: enUS });
}

export function ReleaseList({
  result,
  currentPage,
  hasNextPage,
}: {
  result: GitHubResult<NormalizedRelease[]>;
  currentPage: number;
  hasNextPage: boolean;
}) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].changelogPage;

  if (!result.ok) {
    return (
      <div className="rounded-lg border border-amber-600/25 bg-amber-500/8 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-amber-600/30 bg-amber-500/12 text-amber-700 dark:text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-fg-primary">
              {copy.errorTitle}
            </h2>
            <p className="mt-1.5 text-sm text-fg-secondary">
              {result.error.message} {copy.errorSuffix}
            </p>
            <Button asChild className="mt-5">
              <a
                href={PRODUCT.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{copy.openReleases}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const releases = result.data;

  if (releases.length === 0) {
    return (
      <div className="rounded-lg border border-border-subtle bg-surface-1 p-8 text-center">
        <h2 className="text-lg font-semibold text-fg-primary">
          {copy.emptyTitle}
        </h2>
        <p className="mt-2 text-sm text-fg-secondary">{copy.emptyDesc}</p>
        <Button variant="secondary" asChild className="mt-5">
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{copy.checkReleases}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-xs text-fg-muted">{copy.sourceNote}</p>

      <div className="space-y-8">
        {releases.map((release, index) => {
          const isLatest = currentPage === 1 && index === 0;
          return (
            <article
              key={release.id}
              id={`release-${encodeURIComponent(release.tagName)}`}
              className="rounded-lg border border-border-subtle bg-surface-1"
            >
              <header className="flex flex-col justify-between gap-4 border-b border-border-subtle px-6 py-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={isLatest ? "default" : "secondary"}>
                      {release.version}
                    </Badge>
                    {isLatest ? (
                      <Badge variant="success">{copy.latestBadge}</Badge>
                    ) : null}
                    {release.prerelease ? (
                      <Badge variant="warning">{copy.prereleaseBadge}</Badge>
                    ) : null}
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-fg-primary">
                    {release.name}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatReleaseDate(
                        release.publishedAt,
                        locale,
                        copy.unknownDate,
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Tag className="h-3.5 w-3.5" />
                      {release.tagName}
                    </span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="self-start"
                >
                  <a
                    href={release.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{copy.githubReleaseBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </header>

              <div className="px-6 py-6">
                <MarkdownNotes markdown={release.body} />
              </div>

              {release.assets.length > 0 ? (
                <footer className="border-t border-border-subtle bg-bg-subtle/70 px-6 py-4">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-fg-secondary">
                    <Package className="h-3.5 w-3.5" />
                    {copy.assetsLabel} ({release.assets.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {release.assets.map((asset) => (
                      <a
                        key={asset.id}
                        href={asset.downloadUrl}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-2 px-3 py-1.5 text-xs text-fg-body transition-colors hover:border-accent/50 hover:text-fg-primary"
                      >
                        <span className="font-mono">{asset.name}</span>
                        <span className="text-fg-muted">
                          {formatBytes(asset.size)}
                        </span>
                      </a>
                    ))}
                  </div>
                </footer>
              ) : null}
            </article>
          );
        })}
      </div>

      {currentPage > 1 || hasNextPage ? (
        <nav
          aria-label="Changelog pagination"
          className="flex items-center justify-between border-t border-border-subtle pt-6"
        >
          {currentPage > 1 ? (
            <Button variant="outline" size="sm" asChild>
              <a href={`/changelog?page=${currentPage - 1}`}>{copy.newer}</a>
            </Button>
          ) : (
            <div />
          )}
          <span className="text-xs text-fg-muted">
            {copy.page} {currentPage}
          </span>
          {hasNextPage ? (
            <Button variant="outline" size="sm" asChild>
              <a href={`/changelog?page=${currentPage + 1}`}>{copy.older}</a>
            </Button>
          ) : (
            <div />
          )}
        </nav>
      ) : null}
    </div>
  );
}
