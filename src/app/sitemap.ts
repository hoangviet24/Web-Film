import type { MetadataRoute } from "next";
import { getLatestRelease } from "@/lib/github/releases";
import { buildAbsoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const latestResult = await getLatestRelease();
  const latestPublished =
    latestResult.ok && latestResult.data.publishedAt
      ? new Date(latestResult.data.publishedAt)
      : undefined;

  const validReleaseDate =
    latestPublished && !Number.isNaN(latestPublished.getTime())
      ? latestPublished
      : undefined;

  return [
    {
      url: buildAbsoluteUrl("/"),
      ...(validReleaseDate ? { lastModified: validReleaseDate } : {}),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: buildAbsoluteUrl("/features"),
      ...(validReleaseDate ? { lastModified: validReleaseDate } : {}),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl("/download"),
      ...(validReleaseDate ? { lastModified: validReleaseDate } : {}),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl("/changelog"),
      ...(validReleaseDate ? { lastModified: validReleaseDate } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: buildAbsoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: buildAbsoluteUrl("/privacy"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
