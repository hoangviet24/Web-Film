"use client";

import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PRODUCT } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

export function Footer() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].footer;

  const productLinks = [
    { label: copy.links.overview, href: "/" },
    { label: copy.links.features, href: "/features" },
    { label: copy.links.download, href: "/download" },
    { label: copy.links.changelog, href: "/changelog" },
  ];

  const projectLinks = [
    { label: copy.links.about, href: "/about", external: false },
    { label: copy.links.privacy, href: "/privacy", external: false },
    { label: copy.links.repo, href: PRODUCT.repoUrl, external: true },
    { label: copy.links.releases, href: PRODUCT.releasesUrl, external: true },
  ];

  return (
    <footer className="border-t border-border-subtle bg-bg-base">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-fg-primary"
            >
              <Image
                src="/images/logo-transparent.png"
                alt="Fluent Media Player logo"
                width={26}
                height={26}
                className="h-6.5 w-6.5"
              />
              <span className="text-[15px] font-semibold tracking-tight">
                {PRODUCT.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-secondary">
              {copy.tagline}
            </p>
            <p className="mt-3 text-xs text-fg-muted">{copy.licenseNote}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-primary">
              {copy.productHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-primary">
              {copy.projectHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {projectLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-fg-muted" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PRODUCT.name}. {copy.creditPrefix}{" "}
            <a
              href={PRODUCT.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-secondary underline-offset-4 hover:text-fg-primary hover:underline"
            >
              {PRODUCT.authorHandle}
            </a>
            .
          </p>
          <p>{PRODUCT.platform}</p>
        </div>
      </div>
    </footer>
  );
}
