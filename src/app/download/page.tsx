import type { Metadata } from "next";
import { DownloadView } from "@/components/download/download-view";
import { getLatestRelease } from "@/lib/github/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download Fluent Media Player for Windows 10/11 x64 directly from official GitHub Releases. Choose Installer or Portable ZIP with verified file sizes and checksums.",
  alternates: { canonical: "/download" },
};

export default async function DownloadPage() {
  const latestResult = await getLatestRelease();
  return <DownloadView result={latestResult} />;
}
