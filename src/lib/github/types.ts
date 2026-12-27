import { z } from "zod";

export const GitHubAssetSchema = z.object({
  id: z.number(),
  name: z.string(),
  size: z.number().nonnegative(),
  content_type: z.string().optional().default("application/octet-stream"),
  browser_download_url: z.string().url(),
  download_count: z.number().nonnegative().optional().default(0),
});

export const GitHubReleaseSchema = z.object({
  id: z.number(),
  tag_name: z.string(),
  name: z.string().nullable().transform((val) => val ?? ""),
  body: z.string().nullable().transform((val) => val ?? ""),
  draft: z.boolean(),
  prerelease: z.boolean(),
  published_at: z.string().nullable(),
  html_url: z.string().url(),
  assets: z.array(GitHubAssetSchema).default([]),
});

export const GitHubRepoSchema = z.object({
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  default_branch: z.string(),
  archived: z.boolean(),
  language: z.string().nullable(),
  stargazers_count: z.number().nonnegative(),
  forks_count: z.number().nonnegative(),
  pushed_at: z.string().nullable(),
  license: z
    .object({
      key: z.string(),
      name: z.string(),
      spdx_id: z.string().nullable(),
    })
    .nullable(),
});

export type GitHubAsset = z.infer<typeof GitHubAssetSchema>;
export type GitHubRelease = z.infer<typeof GitHubReleaseSchema>;
export type GitHubRepo = z.infer<typeof GitHubRepoSchema>;

export type GitHubErrorKind =
  | "rate_limit"
  | "not_found"
  | "network"
  | "invalid_response"
  | "http_error";

export type GitHubResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { kind: GitHubErrorKind; message: string; status?: number } };

export interface NormalizedReleaseAsset {
  id: number;
  name: string;
  size: number;
  contentType: string;
  downloadUrl: string;
  downloadCount: number;
  sha256: string | null;
}

export interface NormalizedRelease {
  id: number;
  tagName: string;
  version: string;
  name: string;
  body: string;
  draft: boolean;
  prerelease: boolean;
  publishedAt: string | null;
  htmlUrl: string;
  assets: NormalizedReleaseAsset[];
  installer: NormalizedReleaseAsset | null;
  portable: NormalizedReleaseAsset | null;
}
