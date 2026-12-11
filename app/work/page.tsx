import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Mark, Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { MinorProjects, WorkCards } from "@/components/work-cards";
import { experience, impact, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies (Wheelbase, Lociros, Grammario), smaller projects, open source, and experience: production LLM systems, retrieval, and full-stack products.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        kicker="Work & experience"
        title={
          <>
            What I build, <i>and how it holds up.</i>
          </>
        }
        lead="Production LLM features, retrieval, and the full stack around them. Three case studies, the numbers behind them, and the smaller things I built along the way."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#experience" className="border-cream bg-cream text-teal">
            Experience
          </Button>
          <Button href="#contact" variant="ghost" className="text-cream">
            Get in touch →
          </Button>
        </div>
      </PageHeader>

      <Section
        label="Case studies"
        title={
          <>
            Three products, <Mark>built end to end.</Mark>
          </>
        }
      >
        <WorkCards />
      </Section>

      <Section
        label="By the numbers"
        title={
          <>
            Measured, <Mark>not estimated.</Mark>
          </>
        }
      >
        <ul className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((m) => (
            <li key={m.label} className="reveal border-b border-ink/30 py-6 sm:pr-8">
              <b className="block font-display text-[clamp(3rem,5.6vw,4.5rem)] font-normal leading-none text-ink">{m.value}</b>
              <span className="mono mt-2 block text-red">{m.label}</span>
              <p className="mt-2.5 text-[1.0625rem] leading-snug text-mute">{m.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="projects"
        label="Smaller projects"
        title={
          <>
            Built to learn, <Mark>finished anyway.</Mark>
          </>
        }
      >
        <MinorProjects />
      </Section>

      <Section
        id="experience"
        label="Experience"
        title={
          <>
            Where it <Mark>shipped.</Mark>
          </>
        }
        action={
          <Link href="/about" className="mono border-b border-current pb-1">
            Education &amp; more →
          </Link>
        }
      >
        <ol className="border-t border-ink">
          {experience.map((job) => (
            <li key={job.org} className="grid gap-x-8 gap-y-2 border-b border-ink/30 py-6 lg:grid-cols-[14rem_1fr]">
              <div>
                <span className="mono text-mute">{job.period.replace("Present", "now")}</span>
                <p className="mono mt-1 text-mute">{job.place}</p>
              </div>
              <div>
                <h3>{job.role}</h3>
                <p className="mt-1 text-[1.1875rem] italic text-mute">{job.product ? `${job.org} · ${job.product}` : job.org}</p>
                {job.caseStudy ? (
                  <Link href={job.caseStudy} className="mono mt-4 inline-block border-b border-current pb-1">
                    Read the {job.product} case study →
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        label="Toolbox"
        title={
          <>
            What I reach for, <Mark>and where I proved it.</Mark>
          </>
        }
      >
        <dl className="grid gap-x-10 border-t border-ink sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.area} className="border-b border-ink/30 py-6">
              <dt className="font-display text-[1.875rem] leading-none text-ink">{s.area}</dt>
              <dd className="mt-2 text-[1.0625rem] leading-snug text-mute">{s.proof}</dd>
              <dd className="mono mt-3 text-ink-2">{s.tools.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
