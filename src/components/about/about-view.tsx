"use client";

import { Archive, ExternalLink, FolderTree, Scale, User } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { PRODUCT } from "@/lib/constants";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";
import type { GitHubRepo } from "@/lib/github/types";

export function AboutView({ repo }: { repo: GitHubRepo | null }) {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].aboutPage;

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      >
        <Button asChild>
          <a href={PRODUCT.repoUrl} target="_blank" rel="noopener noreferrer">
            <GitHubIcon className="h-4 w-4" />
            <span>{copy.viewRepo}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </PageHeader>

      <section className="border-b border-border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-fg-primary">
                <User className="h-4 w-4 text-accent-link" />
                <span>{copy.attributionTitle}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {copy.attributionBody1}{" "}
                <a
                  href={PRODUCT.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-fg-primary underline-offset-4 hover:underline"
                >
                  {PRODUCT.authorHandle}
                </a>
                . <code>Cargo.toml</code> {copy.attributionBody2}{" "}
                <span className="text-fg-body">Fluent Media Player Team</span>.{" "}
                {copy.attributionBody3}
              </p>
            </div>

            <div className="rounded-lg border border-border-subtle bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-fg-primary">
                <Scale className="h-4 w-4 text-accent-link" />
                <span>{copy.licenseTitle}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {copy.licenseDeclared}{" "}
                <strong className="font-medium text-fg-primary">
                  MIT License
                </strong>{" "}
                {copy.licenseIn}{" "}
                <a
                  href={PRODUCT.cargoTomlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-link hover:underline"
                >
                  Cargo.toml
                </a>{" "}
                {copy.licenseAfter}
              </p>
              {repo && !repo.license ? (
                <p className="mt-2 text-xs text-fg-muted">
                  {copy.licenseNoFile}
                </p>
              ) : null}
            </div>

            <div className="rounded-lg border border-border-subtle bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-fg-primary">
                <Archive className="h-4 w-4 text-accent-link" />
                <span>{copy.statusTitle}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {repo ? (
                  <Badge variant={repo.archived ? "warning" : "success"}>
                    {repo.archived ? copy.archivedBadge : copy.activeBadge}
                  </Badge>
                ) : (
                  <Badge variant="secondary">{copy.fallbackBadge}</Badge>
                )}
                <Badge variant="outline">{repo?.language ?? "Rust"}</Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-fg-secondary">
                {repo?.archived ? copy.archivedNote : copy.activeNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-bg-elevated/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-fg-primary">
              {copy.stackTitle}
            </h2>
            <p className="mt-2 text-sm text-fg-secondary">
              {copy.stackSubtitle}{" "}
              <code className="font-mono text-fg-body">Cargo.toml</code>,{" "}
              <code className="font-mono text-fg-body">scripts/</code>,{" "}
              <code className="font-mono text-fg-body">installer/</code>.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.stackItems.map((item) => (
              <div
                key={item.name}
                className="rounded-lg border border-border-subtle bg-surface-1 p-5"
              >
                <h3 className="text-sm font-semibold text-fg-primary">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <FolderTree className="h-5 w-5 text-accent-link" />
            <h2 className="text-2xl font-semibold tracking-tight text-fg-primary">
              {copy.archTitle}
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-fg-secondary">
            {copy.archSubtitle}{" "}
            <code className="font-mono text-fg-body">
              {PRODUCT.repoOwner}/{PRODUCT.repoName}
            </code>
            .
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {copy.modules.map((mod) => (
              <div
                key={mod.path}
                className="rounded-md border border-border-subtle bg-surface-1 p-4"
              >
                <code className="font-mono text-xs font-medium text-accent-text">
                  {mod.path}
                </code>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
