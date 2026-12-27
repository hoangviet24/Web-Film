import type { Metadata } from "next";
import { AboutView } from "@/components/about/about-view";
import { getRepositoryInfo } from "@/lib/github/releases";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "About Fluent Media Player: an independent Windows desktop media library and video player built with Rust, egui/eframe, libVLC, SQLite, and Windows Native APIs.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const repoResult = await getRepositoryInfo();
  const repo = repoResult.ok ? repoResult.data : null;
  return <AboutView repo={repo} />;
}
