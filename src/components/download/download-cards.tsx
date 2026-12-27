"use client";

import { format } from "date-fns";
import { enUS, vi as viLocale } from "date-fns/locale";
import {
  AlertCircle,
  Check,
  ExternalLink,
  FolderArchive,
  Package,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PRODUCT } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import type {
  GitHubResult,
  NormalizedRelease,
  NormalizedReleaseAsset,
} from "@/lib/github/types";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import { CopyHashButton } from "./copy-hash-button";
import { ReleaseDownloadLink } from "./release-download-link";

interface PackageSpec {
  id: "installer" | "portable";
  title: string;
  badge: string;
  badgeVariant: "default" | "secondary";
  expectedFilename: string;
  description: string;
  buttonLabel: string;
  buttonVariant: "default" | "secondary";
  icon: typeof Package;
  highlights: readonly string[];
  asset: NormalizedReleaseAsset | null;
}

function formatPublishedDate(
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

function PackageCard({ spec }: { spec: PackageSpec }) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].downloadPage;
  const Icon = spec.icon;
  const isAvailable = Boolean(spec.asset);

  return (
    <Card className="flex h-full flex-col border-border-subtle">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-accent-link">
            <Icon className="h-5 w-5" />
          </div>
          <Badge variant={spec.badgeVariant}>{spec.badge}</Badge>
        </div>

        <CardTitle className="mt-4 text-xl">{spec.title}</CardTitle>
        <p className="text-sm leading-relaxed text-fg-secondary">
          {spec.description}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-5">
        <ul className="space-y-2.5 text-sm text-fg-body">
          {spec.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-link" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Separator />

        <dl className="space-y-2 text-xs">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-fg-muted">{copy.pkgLabel}</dt>
            <dd className="truncate font-mono text-fg-body">
              {spec.asset?.name ?? spec.expectedFilename}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-fg-muted">{copy.sizeLabel}</dt>
            <dd className="font-medium text-fg-primary">
              {spec.asset ? formatBytes(spec.asset.size) : copy.unavailable}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-fg-muted">{copy.statusLabel}</dt>
            <dd>
              {isAvailable ? (
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  {copy.availableStatus}
                </span>
              ) : (
                <span className="font-medium text-amber-700 dark:text-amber-300">
                  {copy.missingStatus}
                </span>
              )}
            </dd>
          </div>
        </dl>

        {spec.asset?.sha256 ? (
          <div className="rounded-md border border-border-subtle bg-bg-subtle p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-fg-muted">
                {copy.checksumLabel}
              </span>
              <CopyHashButton hash={spec.asset.sha256} />
            </div>
            <p className="mt-1.5 break-all font-mono text-[11px] leading-relaxed text-fg-secondary">
              {spec.asset.sha256}
            </p>
          </div>
        ) : null}
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2 pt-0">
        {spec.asset ? (
          <ReleaseDownloadLink
            href={spec.asset.downloadUrl}
            label={spec.buttonLabel}
            variant={spec.buttonVariant}
          />
        ) : (
          <Button variant="secondary" size="lg" disabled className="w-full">
            {copy.missingBtn}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export function DownloadCards({
  result,
}: {
  result: GitHubResult<NormalizedRelease>;
}) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].downloadPage;

  if (!result.ok) {
    return (
      <div className="rounded-lg border border-amber-600/25 bg-amber-500/8 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-amber-600/30 bg-amber-500/12 text-amber-700 dark:text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-fg-primary">
              {copy.errorTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
              {result.error.message} {copy.errorSuffix}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild>
                <a
                  href={PRODUCT.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{copy.viewAllReleases}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const release = result.data;
  const packages: PackageSpec[] = [
    {
      id: "installer",
      title: copy.installerTitle,
      badge: copy.installerBadge,
      badgeVariant: "default",
      expectedFilename: PRODUCT.installerFilename,
      description: copy.installerDesc,
      buttonLabel: copy.installerBtn,
      buttonVariant: "default",
      icon: Package,
      highlights: copy.installerHighlights,
      asset: release.installer,
    },
    {
      id: "portable",
      title: copy.portableTitle,
      badge: copy.portableBadge,
      badgeVariant: "secondary",
      expectedFilename: PRODUCT.portableFilename,
      description: copy.portableDesc,
      buttonLabel: copy.portableBtn,
      buttonVariant: "secondary",
      icon: FolderArchive,
      highlights: copy.portableHighlights,
      asset: release.portable,
    },
  ];

  const unmatchedAssets = release.assets.filter(
    (asset) =>
      asset.id !== release.installer?.id && asset.id !== release.portable?.id,
  );

  return (
    <div className="space-y-8">
      {/* Live Release Summary Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-border-subtle bg-surface-1 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Badge variant="default">{release.version}</Badge>
          <span className="text-sm font-medium text-fg-primary">
            {release.name}
          </span>
          <span className="text-xs text-fg-muted">
            {copy.published}{" "}
            {formatPublishedDate(
              release.publishedAt,
              locale,
              copy.dateUnavailable,
            )}
          </span>
        </div>

        <a
          href={release.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent-link hover:underline"
        >
          <span>{copy.releasePage}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Installer & Portable Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {packages.map((spec) => (
          <PackageCard key={spec.id} spec={spec} />
        ))}
      </div>

      {release.assets.length === 0 ? (
        <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-1 p-4 text-sm text-fg-secondary">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <p>{copy.noAssetsNotice}</p>
        </div>
      ) : null}

      {unmatchedAssets.length > 0 ? (
        <div className="rounded-lg border border-border-subtle bg-surface-1 p-5">
          <h3 className="text-sm font-semibold text-fg-primary">
            {copy.extraAssetsTitle}
          </h3>
          <ul className="mt-3 divide-y divide-border-subtle">
            {unmatchedAssets.map((asset) => (
              <li
                key={asset.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
              >
                <span className="font-mono text-xs text-fg-body">
                  {asset.name}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-fg-muted">
                    {formatBytes(asset.size)}
                  </span>
                  <a
                    href={asset.downloadUrl}
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-accent-link hover:underline"
                  >
                    {copy.downloadShort}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <p className="text-xs text-fg-muted">
          {copy.servedNote} {copy.tagLabel}{" "}
          <code className="font-mono text-fg-secondary">{release.tagName}</code>
        </p>
        <Button variant="outline" size="sm" asChild>
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{copy.viewAllReleases}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </div>
  );
}
