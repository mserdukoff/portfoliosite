import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Filled mono tag. `tone="hue"` picks up the nearest `.hue-*` accent; other tones are fixed.
 */
export const chipVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border font-mono tracking-[0.01em] [&_svg]:size-3",
  {
    variants: {
      tone: {
        neutral: "border-rule bg-paper-2 text-ink-2",
        ink: "border-ink bg-ink text-paper",
        hue: "border-[color-mix(in_srgb,var(--h-500)_30%,transparent)] bg-hue-100 text-hue-700",
        outline: "border-rule-2 bg-transparent text-mute",
        ochre: "border-ochre/30 bg-ochre-100 text-ochre-700",
        clay: "border-clay/30 bg-clay-100 text-clay-700",
        sage: "border-sage/30 bg-sage-100 text-sage-700",
      },
      size: { sm: "h-5 px-1.5 text-[0.625rem]", md: "h-6 px-2 text-[0.6875rem]" },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  },
);

export function Chip({
  className,
  tone,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof chipVariants>) {
  return <span className={cn(chipVariants({ tone, size }), className)} {...props} />;
}
