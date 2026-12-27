"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS, PRODUCT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/ui/brand-icons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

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
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled || mobileOpen
          ? "border-b border-white/8 bg-[#0D0D0D]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Product Name */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md py-1 pr-2 text-[#F5F5F5] transition-opacity hover:opacity-90"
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
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                  active
                    ? "bg-white/6 text-[#F5F5F5]"
                    : "text-[#A1A1AA] hover:bg-white/4 hover:text-[#F5F5F5]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: GitHub + Download */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <a
              href={PRODUCT.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Fluent Media Player on GitHub"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </Button>
          <Button size="sm" asChild>
            <Link href="/download">
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#161616] text-[#F5F5F5] transition-colors hover:bg-[#202020] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/8 bg-[#111111] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => {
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
                        ? "bg-white/8 text-[#F5F5F5]"
                        : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F5F5F5]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="my-2 h-px w-full bg-white/8" />

              <div className="flex flex-col gap-2">
                <Button asChild className="w-full justify-center">
                  <Link href="/download" onClick={() => setMobileOpen(false)}>
                    <Download className="h-4 w-4" />
                    <span>Download for Windows</span>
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
                    <span>View on GitHub</span>
                  </a>
                </Button>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
