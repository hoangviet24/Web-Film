"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const SCREENSHOT_ASSETS = [
  { src: "/screenshots/screenshot-1.png", width: 1173, height: 810 },
  { src: "/screenshots/screenshot-2.png", width: 1175, height: 804 },
  { src: "/screenshots/library-hero.png", width: 1174, height: 805 },
  { src: "/screenshots/screenshot-3.png", width: 945, height: 505 },
] as const;

export function ScreenshotGallery() {
  const { locale } = usePreferences();
  const shots = UI_COPY[locale].featuresPage.screenshots;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {shots.map((shot, idx) => {
        const asset = SCREENSHOT_ASSETS[idx] ?? SCREENSHOT_ASSETS[0];
        return (
          <Dialog key={asset.src}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-1 text-left transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-[#0D0D0D]">
                  <Image
                    src={asset.src}
                    alt={shot.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0D0D0D]/80 text-[#F5F5F5] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-fg-primary">
                    {shot.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                    {shot.description}
                  </p>
                </div>
              </button>
            </DialogTrigger>

            <DialogContent>
              <DialogTitle>{shot.title}</DialogTitle>
              <DialogDescription>{shot.description}</DialogDescription>
              <div className="overflow-hidden rounded-md border border-border-subtle bg-[#0D0D0D]">
                <Image
                  src={asset.src}
                  alt={shot.title}
                  width={asset.width}
                  height={asset.height}
                  className="h-auto max-h-[72vh] w-full object-contain"
                />
              </div>
            </DialogContent>
          </Dialog>
        );
      })}
    </div>
  );
}
