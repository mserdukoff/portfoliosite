import { Kicker } from "@/components/kicker";
import { cn } from "@/lib/utils";

type Props = {
  /** Mono label beside the Greek letter, e.g. "Work & experience". */
  kicker: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

/**
 * Top of every inner page: a printed teal band with a halftone corner, a kicker label,
 * a big serif title and one lead sentence. Renders the page's <h1>.
 */
export function PageHeader({ kicker, title, lead, children, className }: Props) {
  return (
    <header className={cn("plate dots on-teal", className)}>
      <div className="wrap pb-14 pt-12 sm:pb-20 sm:pt-16">
        <Kicker className="text-cream">
          {kicker}
        </Kicker>
        <h1 className="max-w-[16ch] text-[clamp(3.25rem,8vw,6.5rem)] text-cream" style={{ animation: "line-wipe .9s var(--ease-print) both" }}>
          {title}
        </h1>
        {lead ? <p className="mt-6 max-w-[36rem] text-[clamp(1.25rem,2vw,1.4375rem)] leading-snug text-cream/90">{lead}</p> : null}
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </header>
  );
}
