import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ReleaseList } from "@/components/changelog/release-list";
import { Button } from "@/components/ui/button";
import { PRODUCT } from "@/lib/constants";
import { getAllReleases } from "@/lib/github/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Dynamic release history for Fluent Media Player fetched directly from GitHub Releases with sanitized release notes and asset links.",
  alternates: { canonical: "/changelog" },
};

const PER_PAGE = 10;

export default async function ChangelogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const parsedPage = Number.parseInt(params.page ?? "1", 10);
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  // Request one extra item to detect whether another page exists.
  const result = await getAllReleases(PER_PAGE + 1, currentPage);

  const normalizedResult = result.ok
    ? { ok: true as const, data: result.data.slice(0, PER_PAGE) }
    : result;
  const hasNextPage = result.ok && result.data.length > PER_PAGE;

  return (
    <>
      <PageHeader
        eyebrow="Changelog"
        title="Release History"
        description="Official release notes, publication dates, and downloadable assets pulled live from GitHub Releases. Displayed newest first."
      >
        <Button variant="secondary" size="sm" asChild>
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </PageHeader>

      <section>
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ReleaseList
            result={normalizedResult}
            currentPage={currentPage}
            hasNextPage={hasNextPage}
          />
        </div>
      </section>
    </>
  );
}
