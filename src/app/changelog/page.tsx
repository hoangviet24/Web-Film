import type { Metadata } from "next";
import { ChangelogView } from "@/components/changelog/changelog-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllReleases } from "@/lib/github/releases";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

const PER_PAGE = 10;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const parsedPage = Number.parseInt(params.page ?? "1", 10);
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return buildPageMetadata({
    title:
      currentPage > 1
        ? `Changelog (Page ${currentPage}) — Release History`
        : "Changelog & Release Notes",
    description:
      "Official release history and changelogs for Fluent Media Player on Windows x64, fetched live from GitHub Releases with verified assets and checksums.",
    path: currentPage > 1 ? `/changelog?page=${currentPage}` : "/changelog",
  });
}

export default async function ChangelogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const parsedPage = Number.parseInt(params.page ?? "1", 10);
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const result = await getAllReleases(PER_PAGE + 1, currentPage);

  const normalizedResult = result.ok
    ? { ok: true as const, data: result.data.slice(0, PER_PAGE) }
    : result;
  const hasNextPage = result.ok && result.data.length > PER_PAGE;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overview", path: "/" },
          { name: "Changelog", path: "/changelog" },
        ])}
      />
      <ChangelogView
        result={normalizedResult}
        currentPage={currentPage}
        hasNextPage={hasNextPage}
      />
    </>
  );
}
