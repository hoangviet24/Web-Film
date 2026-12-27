"use client";

import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ReleaseList } from "@/components/changelog/release-list";
import { Button } from "@/components/ui/button";
import { PRODUCT } from "@/lib/constants";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import type { GitHubResult, NormalizedRelease } from "@/lib/github/types";

export function ChangelogView({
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

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      >
        <Button variant="secondary" size="sm" asChild>
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{copy.viewGithub}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </PageHeader>

      <section>
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ReleaseList
            result={result}
            currentPage={currentPage}
            hasNextPage={hasNextPage}
          />
        </div>
      </section>
    </>
  );
}
