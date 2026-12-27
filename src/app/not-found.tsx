import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B9EFF]">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[#A1A1AA]">
        The page you requested does not exist or may have moved.
      </p>
      <Button asChild className="mt-7">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Overview</span>
        </Link>
      </Button>
    </section>
  );
}
