import type { Metadata } from "next";
import { PrivacyView } from "@/components/privacy/privacy-view";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Fluent Media Player handles local data storage, viewing history, log sanitization, and GitHub Releases updater network requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
