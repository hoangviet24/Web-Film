import type { Metadata } from "next";
import { ChangelogView } from "@/components/changelog/changelog-view";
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

  const result = await getAllReleases(PER_PAGE + 1, currentPage);

  const normalizedResult = result.ok
    ? { ok: true as const, data: result.data.slice(0, PER_PAGE) }
    : result;
  const hasNextPage = result.ok && result.data.length > PER_PAGE;

  return (
    <ChangelogView
      result={normalizedResult}
      currentPage={currentPage}
      hasNextPage={hasNextPage}
    />
  );
}
