import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/hero-section";
import { PhilosophySection } from "@/components/features/philosophy-section";
import { FeatureShowcase } from "@/components/features/feature-showcase";
import { PlayerExperienceSection } from "@/components/features/player-experience";
import { PerformancePrivacySection } from "@/components/features/performance-privacy";
import { DownloadCta } from "@/components/download/download-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { getLatestRelease } from "@/lib/github/releases";
import {
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: true,
  title:
    "Fluent Media Player — Free Local-First Windows Media Player & Movie Library",
  description:
    "A lightweight, offline video player and local movie library manager for Windows 10/11 built entirely in Rust. Supports subtitles, audio tracks, chapter markers, and portable mode.",
  path: "/",
  keywords: [
    "Fluent Media Player",
    "free Windows media player",
    "local video library manager",
    "offline video player for Windows",
    "Rust media player",
    "Windows media player alternative",
  ],
});

export default async function HomePage() {
  const latestResult = await getLatestRelease();
  const latestRelease = latestResult.ok ? latestResult.data : null;

  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd(latestRelease)} />
      <HeroSection latestRelease={latestRelease} />
      <PhilosophySection />
      <FeatureShowcase />
      <PlayerExperienceSection />
      <PerformancePrivacySection />
      <DownloadCta latestRelease={latestRelease} />
    </>
  );
}
