import type { Metadata } from "next";
import { DownloadView } from "@/components/download/download-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getLatestRelease } from "@/lib/github/releases";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: "Download for Windows 10/11 (Installer & Portable)",
  description:
    "Download the latest Windows x64 release of Fluent Media Player directly from GitHub Releases. Choose the standard Inno Setup Installer or the Portable ZIP with SHA-256 verification.",
  path: "/download",
  keywords: [
    "Fluent Media Player download",
    "portable Windows video player",
    "free Windows media player download",
    "Windows 11 video player installer",
  ],
});

export default async function DownloadPage() {
  const latestResult = await getLatestRelease();
  const latestRelease = latestResult.ok ? latestResult.data : null;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overview", path: "/" },
          { name: "Download", path: "/download" },
        ])}
      />
      <JsonLd data={buildSoftwareApplicationJsonLd(latestRelease)} />
      <DownloadView result={latestResult} />
    </>
  );
}
