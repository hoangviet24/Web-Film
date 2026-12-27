import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/hero-section";
import { PhilosophySection } from "@/components/features/philosophy-section";
import { FeatureShowcase } from "@/components/features/feature-showcase";
import { PlayerExperienceSection } from "@/components/features/player-experience";
import { PerformancePrivacySection } from "@/components/features/performance-privacy";
import { DownloadCta } from "@/components/download/download-cta";
import { getLatestRelease } from "@/lib/github/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const latestResult = await getLatestRelease();
  const latestRelease = latestResult.ok ? latestResult.data : null;

  return (
    <>
      <HeroSection latestRelease={latestRelease} />
      <PhilosophySection />
      <FeatureShowcase />
      <PlayerExperienceSection />
      <PerformancePrivacySection />
      <DownloadCta latestRelease={latestRelease} />
    </>
  );
}
