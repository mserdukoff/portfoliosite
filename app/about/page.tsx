import type { Metadata } from "next";
import Link from "next/link";
import { HalftoneImage } from "@/components/halftone-image";
import { Mark, Section } from "@/components/section";
import { PageHeader } from "@/components/page-header";
import { certifications, education, experience, freelance, interests, intro, now, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Matt Serdukoff: AI and software engineer in Boston, part-time MS at BU, language learner.",
};

const cv = [
  ...experience.map((e) => ({
    when: e.period.replace("Present", "now").replace("–", " – "),
    title: `${e.role} · ${e.org === "Hime" ? "Hime" : "Mass. A&F"}`,
    note: undefined as string | undefined,
    href: e.caseStudy ?? undefined,
  })),
  { when: freelance.period, title: freelance.role, note: undefined, href: undefined },
  ...education.map((e) => ({
    when: e.period.replace(" (expected)", "").replace("–", " – "),
    title: `${e.degree.split(",")[0]} · ${e.school}`,
    note: e.degree.includes(",") ? `${e.degree.split(", ").slice(1).join(", ")}.` : e.note,
    href: undefined,
  })),
];

const tile: Record<string, string> = {
  sketch: "plate dots-full on-teal sm:col-span-4 sm:row-span-3",
  court: "bg-ink text-paper sm:col-span-2",
  shelf: "bg-cream text-teal sm:col-span-2",
  tag: "bg-red text-cream sm:col-span-2",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About"
        title={
          <>
            {intro.headline} <i>{intro.headlineEm}</i>
          </>
        }
      />

      <section className="wrap pt-16 sm:pt-24">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-14 lg:grid-cols-[22.5rem_1fr]">
          <figure className="reveal-wipe md:sticky md:top-[calc(var(--bar-h)+2rem)]">
            <div className="aspect-[4/5] overflow-hidden">
              <HalftoneImage src="/portrait-soft.png" alt="Portrait of Matt Serdukoff, printed as a halftone." />
            </div>
            <figcaption className="mono mt-2.5 text-mute">Fig. 1: self, in halftone</figcaption>
          </figure>
          <div>
            <div className="max-w-[45rem] space-y-5 text-[clamp(1.25rem,1.9vw,1.4375rem)] leading-[1.45]">
              {intro.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <dl className="mono mt-9 grid grid-cols-2 border-t border-ink sm:grid-cols-4">
              {intro.facts.map((f) => (
                <div key={f.label} className="pb-1 pt-3">
                  <dt className="mb-1 text-mute">{f.label}</dt>
                  <dd className="text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <blockquote className="mt-14 border-l-2 border-red pl-6">
              <p className="mono text-mute">How I work</p>
              <p className="mt-3 max-w-[42rem] text-[1.25rem] leading-[1.5]">{site.aboutClose}</p>
            </blockquote>

            <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-y border-ink py-5">
              <span className="mono">Now · {now.date}</span>
              <p className="text-[1.375rem] leading-snug">
                {now.items.map((n, i) => (
                  <span key={n.em}>
                    {n.pre} <b className="bg-cream px-1 font-normal italic text-teal">{n.em}</b> {n.post}
                    {i < now.items.length - 1 ? <span className="text-mute"> · </span> : null}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section
        label="Experience & education"
        title={
          <>
            Where I’ve <Mark>worked and studied.</Mark>
          </>
        }
      >
        <ol className="border-t border-ink">
          {cv.map((row) => (
            <li key={row.title} className="grid gap-x-6 gap-y-1 border-b border-ink/30 py-5 sm:grid-cols-[10rem_1fr]">
              <span className="mono pt-1.5 text-mute">{row.when}</span>
              <div>
                <b className="block font-display text-[1.75rem] font-normal leading-[1.1] text-ink">
                  {row.href ? (
                    <Link href={row.href} className="link">
                      {row.title}
                    </Link>
                  ) : (
                    row.title
                  )}
                </b>
                {row.note ? <p className="mt-1 text-[1.125rem] text-mute">{row.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="mono mt-6 text-mute">
          Certificates: {certifications.map((c) => `${c.name} (${c.issuer})`).join(" · ")}
        </p>
      </Section>

      <Section
        label="Off the clock"
        title={
          <>
            When I’m not <Mark>at a keyboard.</Mark>
          </>
        }
      >
        <ul className="grid auto-rows-[minmax(12rem,auto)] gap-4 sm:grid-cols-6">
          {interests.map((it) => (
            <li key={it.id} className={cn("reveal-wipe relative overflow-hidden p-6", tile[it.id])}>
              <span className="mono opacity-80">{it.kicker}</span>
              <h3 className={cn("mb-2.5 mt-2 text-current", it.id === "tag" ? "hand text-[4.5rem] leading-[0.85]" : "text-[2.5rem]", it.id === "sketch" && "text-[clamp(2.5rem,5vw,4rem)]")}>
                {it.title}
              </h3>
              <p className="max-w-[28rem] text-[1.1875rem] leading-snug empty:hidden">
                {it.id === "shelf" ? (
                  <>
                    Serious nonfiction and literary fiction. I liked <i>Crime and Punishment</i> enough to build a retrieval
                    system on it.
                  </>
                ) : (
                  it.body
                )}
              </p>
              {it.id === "court" ? (
                <span
                  aria-hidden
                  className="absolute bottom-6 right-6 size-10 rounded-full bg-[#d8e94a] motion-safe:animate-[ball_1.5s_cubic-bezier(.5,0,.5,1)_infinite]"
                />
              ) : null}
              {it.id === "sketch" ? (
                <p aria-hidden className="hand absolute bottom-6 right-6 rotate-[-4deg] text-[2rem] opacity-80">
                  graphite, mostly ✎
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[1.25rem]">
          And always partway through a language.{" "}
          <Link href="/language" className="link">
            Which ones, and why →
          </Link>
        </p>
      </Section>
    </>
  );
}
