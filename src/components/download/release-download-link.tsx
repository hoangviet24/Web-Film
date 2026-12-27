"use client";

import * as React from "react";
import { Download, Loader2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ReleaseDownloadLink({
  href,
  label,
  variant = "default",
  className,
}: {
  href: string;
  label: string;
  variant?: "default" | "secondary";
  className?: string;
}) {
  const [starting, setStarting] = React.useState(false);

  const handleClick = () => {
    setStarting(true);
    window.setTimeout(() => setStarting(false), 2200);
  };

  return (
    <a
      href={href}
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        buttonVariants({ variant, size: "lg" }),
        "w-full justify-center",
        className,
      )}
    >
      {starting ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      <span>{starting ? "Starting download..." : label}</span>
    </a>
  );
}
