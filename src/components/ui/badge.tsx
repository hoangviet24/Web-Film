import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "border-[#0078D4]/35 bg-[#0078D4]/12 text-[#6CB8FF]",
        secondary:
          "border-white/10 bg-[#1C1C1C] text-[#A1A1AA]",
        outline:
          "border-white/12 bg-transparent text-[#A1A1AA]",
        warning:
          "border-amber-500/30 bg-amber-500/10 text-amber-300",
        success:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
