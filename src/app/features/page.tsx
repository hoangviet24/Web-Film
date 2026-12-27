import type { Metadata } from "next";
import { FeaturesView } from "@/components/features/features-view";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Fluent Media Player features: offline series grouping, native libVLC playback, subtitle sync, OP/ED detection, chapter markers, and keyboard shortcuts.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return <FeaturesView />;
}
