import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { languages, type LinguisticsTopic, projects } from "@/lib/site";

/** One quiet surface for a demo, with a one-line italic caption. */
function Specimen({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="mt-8 border border-ink/25 bg-raised p-4 sm:p-6">
      {children}
      <figcaption className="mono mt-6 text-mute">{caption}</figcaption>
    </figure>
  );
}

export function Topic({
  topic,
  summary,
  applied,
  demo,
}: {
  topic: LinguisticsTopic;
  summary: string;
  /** One short line per project, keyed by slug. */
  applied: Record<string, string>;
  demo?: { title: string; node: React.ReactNode };
}) {
  return (
    <div className="max-w-[48rem]">
      <h2 className="text-[clamp(2.25rem,4vw,3.25rem)]">{topic.title}</h2>
      <p className="mt-4 text-[1.25rem] leading-[1.45]">{summary}</p>

      {topic.examples.length ? (
        <ul className="mt-4 grid gap-3">
          {topic.examples.map((example) => (
            <li key={example.text}>
              <p className="text-[clamp(1.375rem,2.4vw,1.75rem)] leading-snug text-ink">
                <bdi lang={example.lang} dir={example.dir}>
                  {example.text}
                </bdi>
              </p>
              <p className="text-sm italic text-mute">{example.gloss}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {demo ? <Specimen caption={demo.title}>{demo.node}</Specimen> : null}

      <ul className="mt-6 grid gap-2 text-[1.0625rem] text-ink-2">
        {Object.entries(applied).map(([slug, line]) => {
          const project = projects.find((entry) => entry.slug === slug);
          if (!project?.caseStudy) return null;
          return (
            <li key={slug}>
              <Link href={project.caseStudy} className="link inline-flex items-baseline gap-0.5 text-ink">
                {project.title}
                <ArrowUpRight aria-hidden className="size-3.5 self-center" />
              </Link>{" "}
              <span className="text-mute">{line}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SpokenLanguages() {
  return (
    <ul className="grid max-w-[44rem] border-t border-ink">
      {languages.map((language) => (
        <li key={language.name} className="flex items-baseline justify-between gap-4 border-b border-ink/25 py-2.5 text-ink">
          <span className="font-display text-[1.75rem] leading-none">{language.name}</span>
          <span className="mono text-mute">{language.level}</span>
        </li>
      ))}
    </ul>
  );
}
