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

const SCREENSHOTS = [
  {
    src: "/screenshots/screenshot-1.png",
    title: "Playback & Episode Playlist",
    description:
      "Windowed playback with live seekbar hover thumbnail preview, playback speed dropdown, and episode sidebar.",
  },
  {
    src: "/screenshots/screenshot-2.png",
    title: "Floating Mini Player (PiP)",
    description:
      "Always-on-top resizable Mini Player window while the main viewport offers one-click dock-back.",
  },
  {
    src: "/screenshots/library-hero.png",
    title: "Welcome & Continue Watching",
    description:
      "Drag-and-drop folder or video file entry screen with recent playback resume state.",
  },
  {
    src: "/screenshots/screenshot-3.png",
    title: "Windows 11 Open With Integration",
    description:
      "Standard Installer registration places Fluent Media Player directly in Windows File Explorer context menus.",
  },
] as const;

export function ScreenshotGallery() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {SCREENSHOTS.map((shot) => (
        <Dialog key={shot.src}>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/8 bg-[#161616] text-left transition-colors hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078D4] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-[#0D0D0D]">
                <Image
                  src={shot.src}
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
                <h3 className="text-sm font-semibold text-[#F5F5F5]">
                  {shot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {shot.description}
                </p>
              </div>
            </button>
          </DialogTrigger>

          <DialogContent>
            <DialogTitle>{shot.title}</DialogTitle>
            <DialogDescription>{shot.description}</DialogDescription>
            <div className="overflow-hidden rounded-md border border-white/10 bg-[#0D0D0D]">
              <Image
                src={shot.src}
                alt={shot.title}
                width={1200}
                height={816}
                className="h-auto max-h-[72vh] w-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
