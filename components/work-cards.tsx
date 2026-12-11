import Link from "next/link";
import { getProject, openSource, projects, taglines } from "@/lib/site";
import { cn } from "@/lib/utils";

const cards = [
  { slug: "wheelbase", span: "lg:col-span-7", tone: "teal", kicker: "Hime · 2024–now" },
  { slug: "lociros", span: "lg:col-span-5", tone: "cream", kicker: "Solo · 2026" },
  { slug: "grammario", span: "lg:col-span-5", tone: "cream", kicker: "Solo · 2024–now" },
] as const;

/** The three case studies plus the pandas PR, as printed blocks on a 12-column grid. */
export function WorkCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {cards.map((c, i) => {
        const p = getProject(c.slug);
        if (!p?.caseStudy) return null;
        return (
          <Link
            key={c.slug}
            href={p.caseStudy}
            className={cn(
              "group plate dots reveal-wipe flex min-h-[20rem] flex-col p-6 sm:min-h-[22rem] sm:p-7",
              c.tone === "cream" && "cream",
              c.span,
            )}
          >
            <span className="mono opacity-80">{c.kicker}</span>
            <h3 className="mb-3 mt-3 text-[clamp(3rem,5.4vw,4.25rem)] leading-[0.9]">{p.title}</h3>
            <p className="max-w-[27rem] text-[1.25rem] leading-snug">{p.blurb}</p>
            <ul className="mono mt-auto flex flex-wrap gap-2 pt-6">
              {p.stack.slice(0, 4).map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
            <span aria-hidden className="nudge absolute right-6 top-5 text-[2rem]">
              ↗
            </span>
            <span aria-hidden className="absolute -bottom-10 right-5 font-display text-[12.5rem] italic leading-none opacity-[0.12]">
              {String(i + 1).padStart(2, "0")}
            </span>
          </Link>
        );
      })}

      <a
        href={openSource.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group plate dots reveal-wipe flex min-h-[20rem] flex-col p-6 sm:min-h-[22rem] sm:p-7 lg:col-span-7"
      >
        <span className="mono opacity-80">Open source · merged {openSource.merged.slice(0, 4)}</span>
        <h3 className="mb-3 mt-3 text-[clamp(3rem,5.4vw,4.25rem)] leading-[0.9]">pandas #{openSource.pr}</h3>
        <p className="max-w-[30rem] text-[1.25rem] leading-snug">
          Plotting a frame with duplicate column names said there was no numeric data. Now it says what is actually wrong. Merged
          by a core maintainer without revisions.
        </p>
        <ul className="mono mt-auto flex flex-wrap gap-2 pt-6">
          <li className="pill">Python</li>
          <li className="pill">{openSource.diff}</li>
        </ul>
        <span aria-hidden className="nudge absolute right-6 top-5 text-[2rem]">
          ↗
        </span>
        <span aria-hidden className="absolute -bottom-10 right-5 font-display text-[12.5rem] italic leading-none opacity-[0.12]">
          04
        </span>
      </a>
    </div>
  );
}

/** Smaller projects as a ruled row of cells. */
export function MinorProjects({ slugs }: { slugs?: string[] }) {
  const list = projects.filter((p) => !p.featured && (slugs ? slugs.includes(p.slug) : true));
  return (
    <ul className="grid border-y border-ink sm:grid-cols-2 lg:grid-cols-4">
      {list.map((p) => {
        const inner = (
          <>
            <span className="mono text-mute">{p.period === "Completed" ? p.stack[0] : p.period}</span>
            <b className="my-1.5 block font-display text-[1.875rem] font-normal leading-none text-ink">{p.title}</b>
            <span className="block text-[1.0625rem] leading-snug">{taglines[p.slug] ?? p.summary.split(". ")[0]}</span>
          </>
        );
        return (
          <li
            key={p.slug}
            id={p.slug}
            className="scroll-mt-28 border-b border-ink/25 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="block h-full px-4 py-5 transition-colors hover:bg-cream">
                {inner}
              </a>
            ) : (
              <div className="h-full px-4 py-5">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
