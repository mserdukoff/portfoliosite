import { cn } from "@/lib/utils";

/** LABEL ─────────  The section opener used across the site. */
export function Kicker({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2" | "div";
}) {
  return (
    <Tag className={cn("kicker", className)}>
      <span className="mono">{children}</span>
      <span aria-hidden className="rule" />
    </Tag>
  );
}
