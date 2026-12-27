import { format } from "date-fns";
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
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PRODUCT } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import type {
  GitHubResult,
  NormalizedRelease,
  NormalizedReleaseAsset,
} from "@/lib/github/types";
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

function formatPublishedDate(value: string | null): string {
  if (!value) return "Date unavailable";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "Date unavailable";
  return format(parsed, "MMMM d, yyyy");
}

function PackageCard({ spec }: { spec: PackageSpec }) {
  const Icon = spec.icon;
  const isAvailable = Boolean(spec.asset);

  return (
    <Card className="flex h-full flex-col border-white/10">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-[#202020] text-[#3B9EFF]">
            <Icon className="h-5 w-5" />
          </div>
          <Badge variant={spec.badgeVariant}>{spec.badge}</Badge>
        </div>

        <CardTitle className="mt-4 text-xl">{spec.title}</CardTitle>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          {spec.description}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-5">
        <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
          {spec.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B9EFF]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Separator />

        <dl className="space-y-2 text-xs">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[#71717A]">Package</dt>
            <dd className="truncate font-mono text-[#D4D4D8]">
              {spec.asset?.name ?? spec.expectedFilename}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[#71717A]">File size</dt>
            <dd className="font-medium text-[#F5F5F5]">
              {spec.asset ? formatBytes(spec.asset.size) : "Unavailable"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[#71717A]">Status</dt>
            <dd>
              {isAvailable ? (
                <span className="font-medium text-emerald-400">
                  Available from GitHub Releases
                </span>
              ) : (
                <span className="font-medium text-amber-300">
                  Not included in this release
                </span>
              )}
            </dd>
          </div>
        </dl>

        {spec.asset?.sha256 ? (
          <div className="rounded-md border border-white/8 bg-[#111111] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                SHA-256 Checksum
              </span>
              <CopyHashButton hash={spec.asset.sha256} />
            </div>
            <p className="mt-1.5 break-all font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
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
            Package unavailable in latest release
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
  if (!result.ok) {
    return (
      <div className="rounded-lg border border-amber-500/25 bg-amber-500/6 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#F5F5F5]">
              Unable to load release assets automatically
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
              {result.error.message} Download links are never hardcoded or
              fabricated. Visit GitHub Releases directly to access verified
              installers and checksums.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild>
                <a
                  href={PRODUCT.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View all releases on GitHub</span>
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
      title: "Installer",
      badge: "Recommended",
      badgeVariant: "default",
      expectedFilename: PRODUCT.installerFilename,
      description:
        "Recommended for most Windows users who want seamless system integration.",
      buttonLabel: "Download Installer",
      buttonVariant: "default",
      icon: Package,
      highlights: [
        "Standard Windows installation via Inno Setup.",
        "Start menu shortcut and uninstaller integration.",
        "Windows Explorer \"Open With\" registration.",
        "Application data stored in %APPDATA%\\FluentMediaPlayer\\.",
      ],
      asset: release.installer,
    },
    {
      id: "portable",
      title: "Portable",
      badge: "No Install",
      badgeVariant: "secondary",
      expectedFilename: PRODUCT.portableFilename,
      description:
        "For users who prefer a self-contained folder without modifying the Windows Registry.",
      buttonLabel: "Download Portable",
      buttonVariant: "secondary",
      icon: FolderArchive,
      highlights: [
        "No conventional installation required.",
        "Extract and run FluentMediaPlayer.exe directly.",
        "No Windows Registry writes.",
        "Application data stored in the portable ./data/ directory.",
      ],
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
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/8 bg-[#161616] px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Badge variant="default">{release.version}</Badge>
          <span className="text-sm font-medium text-[#F5F5F5]">
            {release.name}
          </span>
          <span className="text-xs text-[#71717A]">
            Published {formatPublishedDate(release.publishedAt)}
          </span>
        </div>

        <a
          href={release.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#3B9EFF] hover:underline"
        >
          <span>Release page on GitHub</span>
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
        <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-[#161616] p-4 text-sm text-[#A1A1AA]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <p>
            This release currently has no downloadable files attached. Check the
            GitHub releases page for older or updated builds.
          </p>
        </div>
      ) : null}

      {unmatchedAssets.length > 0 ? (
        <div className="rounded-lg border border-white/8 bg-[#161616] p-5">
          <h3 className="text-sm font-semibold text-[#F5F5F5]">
            Additional release assets
          </h3>
          <ul className="mt-3 divide-y divide-white/8">
            {unmatchedAssets.map((asset) => (
              <li
                key={asset.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
              >
                <span className="font-mono text-xs text-[#D4D4D8]">
                  {asset.name}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[#71717A]">
                    {formatBytes(asset.size)}
                  </span>
                  <a
                    href={asset.downloadUrl}
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#3B9EFF] hover:underline"
                  >
                    Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
        <p className="text-xs text-[#71717A]">
          All downloads are served directly from GitHub Releases over HTTPS.
          Tag: <code className="font-mono text-[#A1A1AA]">{release.tagName}</code>
        </p>
        <Button variant="outline" size="sm" asChild>
          <a
            href={PRODUCT.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View all releases on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </div>
  );
}
