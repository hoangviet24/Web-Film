"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { usePreferences } from "@/components/layout/preferences-provider";
import { LanguageSwitcher, ThemeSwitcher } from "@/components/layout/controls";
import { UI_COPY } from "@/lib/i18n/dictionaries";

export function Navbar() {
  const pathname = usePathname();
  const { locale } = usePreferences();
  const copy = UI_COPY[locale];

  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = [
    { label: copy.nav.overview, href: "/" },
    { label: copy.nav.features, href: "/features" },
    { label: copy.nav.changelog, href: "/changelog" },
    { label: copy.nav.about, href: "/about" },
  ];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.skipToMain}
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-200",
          scrolled || mobileOpen
            ? "border-b border-border-subtle bg-bg-base/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Logo + Product Name */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-1 text-fg-primary transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/logo-transparent.png"
              alt="Fluent Media Player logo"
              width={28}
              height={28}
              priority
              className="h-7 w-7 shrink-0"
            />
            <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">
              {PRODUCT.name}
            </span>
          </Link>

          {/* Center: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-surface-active text-fg-primary"
                      : "text-fg-secondary hover:bg-surface-hover hover:text-fg-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language, Theme, GitHub, Download */}
          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <Button variant="ghost" size="icon" asChild>
              <a
                href={PRODUCT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Fluent Media Player on GitHub"
                title={copy.nav.github}
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </Button>
            <Button size="sm" asChild>
              <Link href="/download">
                <Download className="h-3.5 w-3.5" />
                <span>{copy.nav.download}</span>
              </Link>
            </Button>
          </div>

          {/* Mobile / Tablet Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <ThemeSwitcher className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-surface-1 text-fg-primary transition-colors hover:bg-surface-2 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border-subtle bg-bg-elevated lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
                {navItems.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-surface-active text-fg-primary"
                          : "text-fg-secondary hover:bg-surface-hover hover:text-fg-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="my-2 h-px w-full bg-border-subtle" />

                <div className="flex flex-wrap items-center justify-between gap-3 py-1 sm:hidden">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-fg-muted">
                      {copy.nav.language}
                    </span>
                    <LanguageSwitcher />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-fg-muted">
                      {copy.nav.theme}
                    </span>
                    <ThemeSwitcher />
                  </div>
                </div>

                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <Button asChild className="w-full justify-center">
                    <Link href="/download" onClick={() => setMobileOpen(false)}>
                      <Download className="h-4 w-4" />
                      <span>{copy.nav.downloadWindows}</span>
                    </Link>
                  </Button>
                  <Button
                    variant="secondary"
                    asChild
                    className="w-full justify-center"
                  >
                    <a
                      href={PRODUCT.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{copy.nav.viewGithub}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
