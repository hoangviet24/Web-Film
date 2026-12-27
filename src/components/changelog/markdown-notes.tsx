"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

export function MarkdownNotes({ markdown }: { markdown: string }) {
  const { locale } = usePreferences();
  const emptyText = UI_COPY[locale].changelogPage.noNotes;

  if (!markdown.trim()) {
    return <p className="text-sm italic text-fg-muted">{emptyText}</p>;
  }

  return (
    <div className="prose prose-sm dark:prose-invert release-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={{
          a: ({ href, children, ...props }) => {
            const safeHref =
              typeof href === "string" &&
              (href.startsWith("https://") ||
                href.startsWith("http://") ||
                href.startsWith("#"))
                ? href
                : undefined;

            return (
              <a
                href={safeHref}
                target={safeHref?.startsWith("http") ? "_blank" : undefined}
                rel={
                  safeHref?.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
