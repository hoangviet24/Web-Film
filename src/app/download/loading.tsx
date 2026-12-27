import { Skeleton } from "@/components/ui/skeleton";

export default function DownloadLoading() {
  return (
    <div>
      <section className="border-b border-border-subtle bg-bg-elevated/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="mt-4 h-12 w-full max-w-xl" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Skeleton className="h-14 w-full rounded-lg" />
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-[440px] w-full rounded-lg" />
          <Skeleton className="h-[440px] w-full rounded-lg" />
        </div>
      </section>
    </div>
  );
}
