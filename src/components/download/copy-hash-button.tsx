"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

export function CopyHashButton({ hash }: { hash: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "SHA-256 checksum copied" : "Copy SHA-256 checksum"}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-2 text-fg-secondary transition-colors hover:bg-surface-3 hover:text-fg-primary cursor-pointer"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
