import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

export function MarkdownNotes({ markdown }: { markdown: string }) {
  if (!markdown.trim()) {
    return (
      <p className="text-sm italic text-[#71717A]">
        No release notes were provided for this release.
      </p>
    );
  }

  return (
    <div className="prose prose-invert prose-sm release-markdown">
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
