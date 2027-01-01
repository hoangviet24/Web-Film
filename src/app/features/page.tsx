import type { Metadata } from "next";
import { FeaturesView } from "@/components/features/features-view";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Features — Local Movie Library Organizer & Video Player",
  description:
    "Explore Fluent Media Player features: offline series and season grouping, subtitle sync, audio tracks, chapter markers, OP/ED detection, Mini Player, and keyboard shortcuts for Windows.",
  path: "/features",
  keywords: [
    "movie library organizer",
    "video player with subtitle support",
    "local media management",
    "Windows movie collection manager",
    "Fluent Media Player features",
  ],
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overview", path: "/" },
          { name: "Features", path: "/features" },
        ])}
      />
      <FeaturesView />
    </>
  );
}
