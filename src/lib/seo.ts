import type { Metadata } from "next";
import { PRODUCT } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";
import type { NormalizedRelease } from "@/lib/github/types";

export function isProductionDeployment(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  return !vercelEnv || vercelEnv === "production";
}

export function buildAbsoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") {
    return `${base}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${PRODUCT.name}`;
  const allowIndex = isProductionDeployment();

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: allowIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      type: "website",
      siteName: PRODUCT.name,
      title: fullTitle,
      description,
      url: canonicalUrl,
      locale: "en_US",
      alternateLocale: ["vi_VN"],
      images: [
        {
          url: buildAbsoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${PRODUCT.name} — Local-first Windows movie library and video player built with Rust`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [buildAbsoluteUrl("/twitter-image")],
    },
  };
}

export function buildWebSiteJsonLd() {
  const baseUrl = buildAbsoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}#website`,
    name: PRODUCT.name,
    url: baseUrl,
    description:
      "Official website for Fluent Media Player — a free, local-first Windows media player and offline movie library manager built entirely in Rust.",
    inLanguage: ["en", "vi"],
    author: {
      "@type": "Person",
      name: PRODUCT.authorHandle,
      url: PRODUCT.authorUrl,
    },
  };
}

export function buildSoftwareApplicationJsonLd(
  latestRelease: NormalizedRelease | null,
) {
  const baseUrl = buildAbsoluteUrl("/");
  const downloadUrls: string[] = [];
  if (latestRelease?.installer?.downloadUrl) {
    downloadUrls.push(latestRelease.installer.downloadUrl);
  }
  if (latestRelease?.portable?.downloadUrl) {
    downloadUrls.push(latestRelease.portable.downloadUrl);
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${baseUrl}#software`,
    name: PRODUCT.name,
    alternateName: "Film Library (Rust Edition)",
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Video Player & Local Movie Library Manager",
    operatingSystem: "Windows 10, Windows 11",
    url: baseUrl,
    downloadUrl:
      downloadUrls[0] ?? buildAbsoluteUrl("/download"),
    sameAs: [PRODUCT.repoUrl, PRODUCT.releasesUrl],
    description:
      "A free, local-first Windows movie library manager and video player built entirely in Rust with embedded libVLC and SQLite. Features offline series grouping, subtitles, audio tracks, chapter markers, and a portable edition.",
    screenshot: [
      buildAbsoluteUrl("/screenshots/screenshot-1.png"),
      buildAbsoluteUrl("/screenshots/screenshot-2.png"),
      buildAbsoluteUrl("/screenshots/library-hero.png"),
      buildAbsoluteUrl("/screenshots/screenshot-3.png"),
    ],
    softwareRequirements: "Windows 10 (1809+) or Windows 11 64-bit (x64)",
    license: PRODUCT.cargoTomlUrl,
    author: {
      "@type": "Person",
      name: PRODUCT.authorHandle,
      url: PRODUCT.authorUrl,
    },
  };

  if (latestRelease) {
    schema.softwareVersion = latestRelease.version.replace(/^v/, "");
    schema.releaseNotes = latestRelease.htmlUrl;
    if (latestRelease.publishedAt) {
      schema.datePublished = latestRelease.publishedAt;
    }
    if (latestRelease.installer) {
      schema.fileSize = `${(latestRelease.installer.size / (1024 * 1024)).toFixed(2)} MB`;
    }
  }

  return schema;
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}
