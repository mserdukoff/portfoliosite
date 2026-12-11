import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InkImage } from "@/components/ink-image";
import { Button } from "@/components/ui/button";
import { hueClass } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The single reading column used across work, projects, and journal. */
export function Col({
  children,
  wide,
  className,
}: {
  children: React.ReactNode;
  wide?: boolean;
  className?: string;
}) {
  return (
    <div className="wrap">
      <div className={cn("mx-auto w-full", wide ? "max-w-[64rem]" : "max-w-[46rem]", className)}>{children}</div>
    </div>
  );
}

/** Small plain heading for a group of rows. */
export function GroupHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="!text-[0.9375rem] font-normal !leading-none tracking-normal text-mute">{children}</h2>;
}

/** Printed teal band: back link, title, one-line summary, meta line, and buttons. */
export function CaseHead({
  slug,
  title,
  lead,
  meta,
  links,
}: {
  slug: string;
  title: string;
  lead: string;
  meta: string;
  links: { href: string; label: string; icon?: React.ReactNode }[];
}) {
  return (
    <header className={cn(hueClass(slug), "plate dots on-teal")}>
      <div className="wrap pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Link href="/work" className="mono inline-flex items-center gap-2 opacity-80 hover:opacity-100">
          <span aria-hidden>←</span> Work
        </Link>
        <h1 className="mt-8 text-[clamp(3.75rem,10vw,8rem)] text-cream" style={{ animation: "line-wipe .9s var(--ease-print) both" }}>
          {title}
        </h1>
        <p className="mt-5 max-w-[38rem] text-[clamp(1.375rem,2.4vw,1.75rem)] leading-snug">{lead}</p>
        <p className="mono mt-5 max-w-[44rem] leading-relaxed opacity-75">{meta}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <Button
              key={l.href}
              href={l.href}
              size="sm"
              variant="ghost"
              className={i === 0 ? "border-cream bg-cream text-teal hover:bg-cream/90" : "border-cream/60 text-cream"}
              icon={l.icon}
              iconRight={l.href.startsWith("http") ? <ArrowUpRight aria-hidden /> : <ArrowRight aria-hidden />}
            >
              {l.label}
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}

/** Screenshot, allowed to run wider than the text column. */
export function CaseShot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <Col wide className="pb-4 pt-12 sm:pt-16">
      <div className="ink-group reveal-wipe">
        <InkImage src={src} alt={alt} width={width} height={height} priority className="aspect-[16/9] sm:aspect-[2.4/1]" />
      </div>
    </Col>
  );
}

/** A heading with short prose beneath it. Spacing, not rules, separates sections. */
export function CaseSection({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-16 first:mt-0 sm:mt-20">
      <Col>
        <h2 className="border-t border-ink pt-5 text-[clamp(2.25rem,4.4vw,3.25rem)]">{title}</h2>
        <div className="prose-ink mt-5 space-y-0 [&>*+*]:mt-4">{children}</div>
      </Col>
    </section>
  );
}

/** A plain bulleted list. */
export function Points({ items }: { items: readonly React.ReactNode[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Bold lead-in followed by text, one per entry; no boxes. */
export function Defs({ items }: { items: readonly { title: string; body: React.ReactNode }[] }) {
  return (
    <dl className="not-prose grid gap-4">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-display text-[1.5rem] leading-tight text-ink">{item.title}</dt>
          <dd className="mt-0.5">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A quiet recessed surface for an interactive specimen or diagram. */
export function Specimen({
  caption,
  children,
  className,
}: {
  caption?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("not-prose", className)}>
      <div className="border border-ink/25 bg-raised p-4 sm:p-5">{children}</div>
      {caption ? <figcaption className="mono mt-2.5 leading-snug text-mute">{caption}</figcaption> : null}
    </figure>
  );
}

/** Closing "Next project" link: a full-width row that fills with teal. */
export function CaseNext({ href, title, slug }: { href: string; title: string; slug: string }) {
  return (
    <Col wide className={cn(hueClass(slug), "pt-20")}>
      <Link href={href} className="fill-row group flex items-end justify-between gap-4 border-y border-ink px-3 py-8 text-ink">
        <span>
          <span className="mono block text-mute">Next case study</span>
          <span className="mt-2 block font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.9]">{title}</span>
        </span>
        <ArrowRight aria-hidden className="mb-3 size-8 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </Col>
  );
}

/** A list row: title and muted line on the left, period on the right, small links below. */
export function ListRow({
  title,
  href,
  line,
  period,
  links,
  className,
  media,
}: {
  title: string;
  href?: string;
  line?: React.ReactNode;
  period?: string;
  links?: { href: string; label: string }[];
  className?: string;
  media?: React.ReactNode;
}) {
  const heading = <span className="text-[1.1875rem] leading-snug tracking-[-0.01em] text-ink">{title}</span>;
  return (
    <li className={cn("flex gap-4", className)}>
      {media}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          {href ? (
            href.startsWith("http") ? (
              <a href={href} className="link w-fit">{heading}</a>
            ) : (
              <Link href={href} className="link w-fit">{heading}</Link>
            )
          ) : (
            heading
          )}
          {period ? <span className="font-mono text-[0.8125rem] tabular-nums text-mute">{period}</span> : null}
        </div>
        {line ? <p className="mt-0.5 text-[0.975rem] leading-snug text-mute">{line}</p> : null}
        {links?.length ? (
          <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
            {links.map((l) =>
              l.href.startsWith("http") ? (
                <a key={l.href} href={l.href} className="link">
                  {l.label} ↗
                </a>
              ) : (
                <Link key={l.href} href={l.href} className="link">
                  {l.label}
                </Link>
              ),
            )}
          </p>
        ) : null}
      </div>
    </li>
  );
}
