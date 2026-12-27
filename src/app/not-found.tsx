"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/layout/preferences-provider";
import { UI_COPY } from "@/lib/i18n/dictionaries";

export default function NotFound() {
  const { locale } = usePreferences();
  const copy = UI_COPY[locale].notFound;

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-link">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg-primary sm:text-4xl">
        {copy.title}
      </h1>
      <p className="mt-3 text-sm text-fg-secondary">{copy.description}</p>
      <Button asChild className="mt-7">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          <span>{copy.backHome}</span>
        </Link>
      </Button>
    </section>
  );
}
