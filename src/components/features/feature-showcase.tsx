"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Database,
  FastForward,
  FolderSync,
  History,
  Layers,
  Library,
  PictureInPicture2,
  Play,
  RefreshCw,
  Search,
  Star,
  Subtitles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/motion-primitives";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const ROW_IMAGES = [
  { src: "/screenshots/library-hero.png", width: 1174, height: 805 },
  { src: "/screenshots/screenshot-2.png", width: 1175, height: 804 },
  { src: "/screenshots/screenshot-3.png", width: 945, height: 505 },
] as const;

const ROW_ICONS = [
  [Library, Layers, Search, Star],
  [Play, Subtitles, PictureInPicture2, Bookmark],
  [FolderSync, FastForward, History, Trash2, Database, RefreshCw],
] as const;

export function FeatureShowcase() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].showcase;

  return (
    <section className="border-b border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-link">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg-primary sm:text-4xl">
                {copy.title}
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="self-start md:self-auto"
            >
              <Link href="/features">
                <span>{copy.viewAll}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-16 space-y-24">
          {copy.rows.map((row, index) => {
            const isReversed = index % 2 === 1;
            const image = ROW_IMAGES[index] ?? ROW_IMAGES[0];
            const icons = ROW_ICONS[index] ?? [];

            return (
              <div
                key={row.eyebrow}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <ScrollReveal
                  className={
                    isReversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                  }
                >
                  <figure>
                    <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-1 p-1.5">
                      <div className="overflow-hidden rounded-[6px] border border-border-subtle bg-[#0D0D0D]">
                        <Image
                          src={image.src}
                          alt={row.imageAlt}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="h-auto w-full object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-2.5 text-xs text-fg-muted">
                      {row.caption}
                    </figcaption>
                  </figure>
                </ScrollReveal>

                <ScrollReveal
                  delay={0.08}
                  className={
                    isReversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
                  }
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">
                    {row.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg-primary sm:text-3xl">
                    {row.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                    {row.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {row.features.map((feature, fIdx) => {
                      const Icon = icons[fIdx] ?? Library;
                      return (
                        <div
                          key={feature.title}
                          className="rounded-md border border-border-subtle bg-surface-1 p-4"
                        >
                          <div className="flex items-center gap-2 text-fg-primary">
                            <Icon className="h-4 w-4 shrink-0 text-accent-link" />
                            <h4 className="text-sm font-medium">
                              {feature.title}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
                            {feature.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
