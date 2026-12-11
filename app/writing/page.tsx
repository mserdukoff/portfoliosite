import type { Metadata } from "next";
import { EssayList } from "@/components/home/home-sections";
import { PageHeader } from "@/components/page-header";
import { journal } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description: "Build notes on Grammario, Wheelbase, Go, and shipping software alone.",
};

export default function WritingPage() {
  const years = [...new Set(journal.map((p) => p.date.slice(0, 4)))];
  return (
    <>
      <PageHeader
        kicker="Writing"
        title={
          <>
            Build notes, <i>kept honestly.</i>
          </>
        }
        lead="What I shipped, what broke, and what I changed my mind about. Mostly Grammario, some Go."
      />
      <div className="wrap">
        {years.map((year) => (
          <section key={year} className="pt-16 sm:pt-20" aria-labelledby={`y-${year}`}>
            <h2 id={`y-${year}`} className="mb-5 font-display text-[clamp(3rem,6vw,4.5rem)] italic text-red">
              {year}
            </h2>
            <EssayList posts={journal.filter((p) => p.date.startsWith(year))} />
          </section>
        ))}
      </div>
    </>
  );
}
