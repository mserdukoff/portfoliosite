import Link from "next/link";
import { Kicker } from "@/components/kicker";
import { cn } from "@/lib/utils";

type Props = {
  /** Mono label in the kicker row. */
  label?: React.ReactNode;
  /** Big serif heading (<h2>). Wrap a phrase in <Mark> for the highlighter. */
  title?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
  /** Right-aligned link under the title, e.g. "All work →". */
  action?: React.ReactNode;
  className?: string;
};

/** A page section: kicker, big heading, content. */
export function Section({ label, title, id, children, action, className }: Props) {
  return (
    <section id={id} className={cn("wrap pt-24 sm:pt-32", className)}>
      {label ? <Kicker>{label}</Kicker> : null}
      {title || action ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {title ? <h2 className="max-w-[18ch]">{title}</h2> : <span />}
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      {children ? <div className={cn("min-w-0", title && "mt-10 sm:mt-12")}>{children}</div> : null}
    </section>
  );
}

/** Highlighted italic phrase inside a heading. */
export function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="marker">
      <i>{children}</i>
    </span>
  );
}

/** Mono "All work →" style link. */
export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group mono inline-flex items-center gap-2 border-b border-current pb-1 text-ink">
      {children} <span aria-hidden className="nudge">→</span>
    </Link>
  );
}
