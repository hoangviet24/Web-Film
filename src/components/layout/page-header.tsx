import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/ui/motion-primitives";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-border-subtle bg-bg-elevated/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <FadeIn className="max-w-3xl">
          <Badge variant="default">{eyebrow}</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg-primary sm:text-5xl sm:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">
            {description}
          </p>
          {children ? (
            <div className="mt-6 flex flex-wrap gap-3">{children}</div>
          ) : null}
        </FadeIn>
      </div>
    </section>
  );
}
