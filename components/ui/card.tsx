import { cn } from "@/lib/utils";

type CardProps = React.ComponentProps<"div"> & {
  /** Lift + stronger shadow on hover (use for clickable cards). */
  interactive?: boolean;
  /** Fill with the surrounding `.hue-*` tint instead of the neutral raised surface. */
  tinted?: boolean;
};

/**
 * Raised card: warm layered shadow, 1px border, 14px radius. Put `hue-ochre|hue-clay|hue-sage` on the
 * card (or an ancestor) and pass `tinted` for a project-accent surface.
 */
export function Card({ className, interactive, tinted, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "surface relative overflow-hidden",
        tinted && "tint border-[color-mix(in_srgb,var(--h-500)_28%,var(--rule))]",
        interactive &&
          "transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] active:translate-y-0 active:shadow-[var(--shadow-raised)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("p-4 sm:p-5", className)} {...props} />;
}
