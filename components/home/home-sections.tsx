import Link from "next/link";
import { HalftoneImage } from "@/components/halftone-image";
import { NounCases } from "@/components/noun-cases";
import { Mark, MoreLink, Section } from "@/components/section";
import { MinorProjects, WorkCards } from "@/components/work-cards";
import { claims, formatDate, intro, journal } from "@/lib/site";

/** About: portrait, two-line headline, short intro, four facts. */
export function AboutTeaser() {
  return (
    <Section id="about" label="About">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-14 lg:grid-cols-[22.5rem_1fr]">
        <figure className="reveal-wipe">
          <div className="aspect-[4/5] overflow-hidden">
            <HalftoneImage src="/portrait-soft.png" alt="Portrait of Matt Serdukoff, printed as a halftone." />
          </div>
          <figcaption className="mono mt-2.5 text-mute">Fig. 1: self, in halftone</figcaption>
        </figure>
        <div>
          <h2>
            {intro.headline} <Mark>{intro.headlineEm}</Mark>
          </h2>
          <div className="mt-6 max-w-[45rem] space-y-5 text-[clamp(1.25rem,1.9vw,1.4375rem)] leading-[1.45]">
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
          <div className="mt-9">
            <MoreLink href="/about">More about me</MoreLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Work: case studies first, then the smaller projects. */
export function SelectedWork() {
  return (
    <Section
      id="work"
      label="Work"
      title={
        <>
          What I build <Mark>for a living, and for fun.</Mark>
        </>
      }
      action={<MoreLink href="/work">Work &amp; experience</MoreLink>}
    >
      <WorkCards />
      <div className="mt-5">
        <MinorProjects slugs={["skin-cancer-cnn", "procmon", "purser", "global-terrorism-visualization"]} />
      </div>
    </Section>
  );
}

/** On language: four opinions, then the noun exhibit. */
export function OnLanguage() {
  return (
    <Section
      id="language"
      label="On language: opinions, held loosely"
      title={
        <>
          A few things I believe <Mark>about learning languages.</Mark>
        </>
      }
      action={<MoreLink href="/language">The linguistics behind my tools</MoreLink>}
    >
      <ClaimList />
      <NounCases className="mt-10" />
    </Section>
  );
}

export function ClaimList() {
  return (
    <ol className="border-t border-ink">
      {claims.map((c, i) => (
        <li
          key={c.title}
          className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink/30 py-7 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
        >
          <span aria-hidden className="font-display text-[clamp(2.75rem,5vw,4.5rem)] italic leading-[0.8] text-red">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{c.title}</h3>
            <p className="mt-2.5 max-w-[40rem] text-[1.25rem] leading-[1.4] text-ink-2">{c.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Writing: latest posts as rows that fill with teal on hover. */
export function Writing({ count = 4 }: { count?: number }) {
  return (
    <Section
      id="writing"
      label="Writing"
      title={
        <>
          Build notes, <Mark>kept honestly.</Mark>
        </>
      }
      action={<MoreLink href="/writing">All writing</MoreLink>}
    >
      <EssayList posts={journal.slice(0, count)} />
    </Section>
  );
}

export function EssayList({ posts }: { posts: typeof journal }) {
  return (
    <ul className="border-t border-ink/35">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-ink/35">
          <Link
            href={`/writing/${post.slug}`}
            className="fill-row grid gap-x-8 gap-y-1 px-3 py-6 sm:grid-cols-[8.5rem_1fr_auto] sm:items-baseline"
          >
            <time dateTime={post.date} className="mono text-mute">
              {formatDate(post.date)}
            </time>
            <span>
              <span className="block font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05]">{post.title}</span>
              <span className="mt-1 block text-[1.0625rem] text-mute">{post.gist}</span>
            </span>
            <span aria-hidden className="mono hidden sm:inline">
              Read →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
