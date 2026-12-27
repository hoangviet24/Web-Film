import { format } from "date-fns";
import { Calendar, ExternalLink, Package, ShieldAlert, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCT } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import type { GitHubResult, NormalizedRelease } from "@/lib/github/types";
import { MarkdownNotes } from "./markdown-notes";

function formatReleaseDate(value: string | null): string {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "Unknown date";
  return format(parsed, "MMMM d, yyyy");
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
  if (!result.ok) {
    return (
      <div className="rounded-lg border border-amber-500/25 bg-amber-500/6 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#F5F5F5]">
              Unable to load releases from GitHub
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              {result.error.message} You can browse the complete release history
              directly on GitHub.
            </p>
            <Button asChild className="mt-5">
              <a
                href={PRODUCT.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open GitHub Releases</span>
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
      <div className="rounded-lg border border-white/8 bg-[#161616] p-8 text-center">
        <h2 className="text-lg font-semibold text-[#F5F5F5]">
          No published releases found
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          No public releases are currently listed for this repository page.
        </p>
        <Button variant="secondary" asChild className="mt-5">
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Check GitHub Releases</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-8">
        {releases.map((release, index) => {
          const isLatest = currentPage === 1 && index === 0;
          return (
            <article
              key={release.id}
              id={`release-${encodeURIComponent(release.tagName)}`}
              className="rounded-lg border border-white/10 bg-[#161616]"
            >
              <header className="flex flex-col justify-between gap-4 border-b border-white/8 px-6 py-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={isLatest ? "default" : "secondary"}>
                      {release.version}
                    </Badge>
                    {isLatest ? (
                      <Badge variant="success">Latest</Badge>
                    ) : null}
                    {release.prerelease ? (
                      <Badge variant="warning">Pre-release</Badge>
                    ) : null}
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                    {release.name}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#71717A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatReleaseDate(release.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Tag className="h-3.5 w-3.5" />
                      {release.tagName}
                    </span>
                  </div>
                </div>

                <Button variant="outline" size="sm" asChild className="self-start">
                  <a
                    href={release.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub Release</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </header>

              <div className="px-6 py-6">
                <MarkdownNotes markdown={release.body} />
              </div>

              {release.assets.length > 0 ? (
                <footer className="border-t border-white/8 bg-[#111111]/60 px-6 py-4">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA]">
                    <Package className="h-3.5 w-3.5" />
                    Release Assets ({release.assets.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {release.assets.map((asset) => (
                      <a
                        key={asset.id}
                        href={asset.downloadUrl}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1C1C1C] px-3 py-1.5 text-xs text-[#D4D4D8] transition-colors hover:border-[#0078D4]/50 hover:text-[#F5F5F5]"
                      >
                        <span className="font-mono">{asset.name}</span>
                        <span className="text-[#71717A]">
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
          className="flex items-center justify-between border-t border-white/8 pt-6"
        >
          {currentPage > 1 ? (
            <Button variant="outline" size="sm" asChild>
              <a href={`/changelog?page=${currentPage - 1}`}>Newer releases</a>
            </Button>
          ) : (
            <div />
          )}
          <span className="text-xs text-[#71717A]">Page {currentPage}</span>
          {hasNextPage ? (
            <Button variant="outline" size="sm" asChild>
              <a href={`/changelog?page=${currentPage + 1}`}>Older releases</a>
            </Button>
          ) : (
            <div />
          )}
        </nav>
      ) : null}
    </div>
  );
}
