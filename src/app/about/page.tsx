import type { Metadata } from "next";
import { AboutView } from "@/components/about/about-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getRepositoryInfo } from "@/lib/github/releases";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "About — Rust, egui, libVLC & SQLite Architecture",
  description:
    "Learn about Fluent Media Player: an independent open-source Windows movie library software built with Rust, egui/eframe, embedded libVLC, SQLite, and Win32 APIs.",
  path: "/about",
  keywords: [
    "Rust media player",
    "Windows movie library software",
    "libVLC Windows player",
    "egui media player",
  ],
});

export default async function AboutPage() {
  const repoResult = await getRepositoryInfo();
  const repo = repoResult.ok ? repoResult.data : null;
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overview", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutView repo={repo} />
    </>
  );
}
