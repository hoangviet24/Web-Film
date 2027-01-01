import type { Metadata } from "next";
import { PrivacyView } from "@/components/privacy/privacy-view";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy — Local-First Storage & GitHub Updater",
  description:
    "Understand how Fluent Media Player stores your movie library and viewing history locally in SQLite, redacts %USERPROFILE% from logs, and uses WinHTTP for GitHub updates.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overview", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <PrivacyView />
    </>
  );
}
