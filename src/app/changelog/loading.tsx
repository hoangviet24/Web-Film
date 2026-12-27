import { Skeleton } from "@/components/ui/skeleton";

export default function ChangelogLoading() {
  return (
    <div>
      <section className="border-b border-border-subtle bg-bg-elevated/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="mt-4 h-12 w-72" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
        </div>
      </section>
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Skeleton className="h-72 w-full rounded-lg" />
        <Skeleton className="h-56 w-full rounded-lg" />
      </section>
    </div>
  );
}
