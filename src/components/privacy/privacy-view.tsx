"use client";

import {
  Database,
  ExternalLink,
  FolderLock,
  Globe,
  ShieldCheck,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PRODUCT } from "@/lib/constants";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

const ICONS = [FolderLock, Database, ShieldCheck, Globe, UserX] as const;

export function PrivacyView() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].privacyPage;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <section>
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {copy.sections.map((section, idx) => {
            const Icon = ICONS[idx] ?? FolderLock;
            return (
              <article
                key={section.title}
                className="rounded-lg border border-border-subtle bg-surface-1 p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-accent-link">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-fg-primary">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-fg-secondary">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {"list" in section && section.list ? (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 font-mono text-xs text-fg-body">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}

          <div className="rounded-lg border border-border-subtle bg-bg-subtle p-6 text-sm text-fg-secondary">
            <p className="font-medium text-fg-primary">
              {copy.websiteNoteTitle}
            </p>
            <p className="mt-2 leading-relaxed">{copy.websiteNoteBody}</p>
            <a
              href={PRODUCT.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent-link hover:underline"
            >
              <span>{copy.inspectRepo}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
