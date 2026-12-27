import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FOOTER_LINKS, PRODUCT } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0D0D0D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#F5F5F5]"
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
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {PRODUCT.subtitle} An independent, local-first Windows x64 movie
              library and video player written in Rust with libVLC and SQLite.
            </p>
            <p className="mt-3 text-xs text-[#71717A]">
              Declared under the MIT License in source metadata. UI icons by
              Heroicons (MIT). Media decoding powered by libVLC (LGPL).
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Project
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.project.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-[#71717A]" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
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

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PRODUCT.name}. Open-source desktop
            software by{" "}
            <a
              href={PRODUCT.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] underline-offset-4 hover:text-[#F5F5F5] hover:underline"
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
