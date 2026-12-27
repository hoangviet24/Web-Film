import { z } from "zod";
import { GITHUB_API, PRODUCT } from "@/lib/constants";
import { fetchGitHubJson } from "./client";
import {
  GitHubReleaseSchema,
  GitHubRepoSchema,
  type GitHubRelease,
  type GitHubRepo,
  type GitHubResult,
  type NormalizedRelease,
  type NormalizedReleaseAsset,
} from "./types";

const GitHubReleaseListSchema = z.array(GitHubReleaseSchema);

const SEMVER_PATTERN = /\bv?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\b/;

export function extractVersionLabel(release: Pick<GitHubRelease, "tag_name" | "name">): string {
  const fromName = release.name.match(SEMVER_PATTERN);
  if (fromName?.[1]) return `v${fromName[1]}`;

  const fromTag = release.tag_name.match(SEMVER_PATTERN);
  if (fromTag?.[1]) return `v${fromTag[1]}`;

  return release.tag_name;
}

export function extractSha256Map(body: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!body) return map;

  const lines = body.split(/\r?\n/);
  const shaPattern = /\b([a-fA-F0-9]{64})\b/;

  for (const line of lines) {
    const hashMatch = line.match(shaPattern);
    if (!hashMatch?.[1]) continue;

    const hash = hashMatch[1].toLowerCase();
    const assetMatch = line.match(
      /([A-Za-z0-9._-]+\.(?:exe|zip|msi|7z))/i,
    );
    if (assetMatch?.[1]) {
      map.set(assetMatch[1].toLowerCase(), hash);
    }
  }

  return map;
}

export function normalizeRelease(release: GitHubRelease): NormalizedRelease {
  const shaMap = extractSha256Map(release.body);

  const assets: NormalizedReleaseAsset[] = release.assets.map((asset) => ({
    id: asset.id,
    name: asset.name,
    size: asset.size,
    contentType: asset.content_type,
    downloadUrl: asset.browser_download_url,
    downloadCount: asset.download_count,
    sha256: shaMap.get(asset.name.toLowerCase()) ?? null,
  }));

  const installer =
    assets.find(
      (a) => a.name.toLowerCase() === PRODUCT.installerFilename.toLowerCase(),
    ) ?? null;

  const portable =
    assets.find(
      (a) => a.name.toLowerCase() === PRODUCT.portableFilename.toLowerCase(),
    ) ?? null;

  return {
    id: release.id,
    tagName: release.tag_name,
    version: extractVersionLabel(release),
    name: release.name.trim() || release.tag_name,
    body: release.body.trim(),
    draft: release.draft,
    prerelease: release.prerelease,
    publishedAt: release.published_at,
    htmlUrl: release.html_url,
    assets,
    installer,
    portable,
  };
}

export async function getLatestRelease(): Promise<GitHubResult<NormalizedRelease>> {
  const result = await fetchGitHubJson(
    GITHUB_API.latestRelease,
    GitHubReleaseSchema,
  );

  if (!result.ok) {
    return result;
  }

  return { ok: true, data: normalizeRelease(result.data) };
}

export async function getAllReleases(
  perPage = 30,
  page = 1,
): Promise<GitHubResult<NormalizedRelease[]>> {
  const safePerPage = Math.min(Math.max(1, Math.trunc(perPage)), 100);
  const safePage = Math.max(1, Math.trunc(page));
  const url = `${GITHUB_API.releases}?per_page=${safePerPage}&page=${safePage}`;

  const result = await fetchGitHubJson(url, GitHubReleaseListSchema);
  if (!result.ok) {
    return result;
  }

  const published = result.data
    .filter((release) => !release.draft)
    .map(normalizeRelease)
    .sort((a, b) => {
      const timeA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
      const timeB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
      return timeB - timeA;
    });

  return { ok: true, data: published };
}

export async function getRepositoryInfo(): Promise<GitHubResult<GitHubRepo>> {
  return fetchGitHubJson(GITHUB_API.repo, GitHubRepoSchema, 3600);
}
