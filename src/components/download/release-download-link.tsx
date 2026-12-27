"use client";

import * as React from "react";
import { Download, Loader2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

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
  const { locale } = usePreferences();
  const startingLabel = UI_COPY[locale].downloadPage.startingDownload;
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
      <span>{starting ? startingLabel : label}</span>
    </a>
  );
}
