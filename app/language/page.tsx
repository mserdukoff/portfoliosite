import type { Metadata } from "next";
import { Constellation } from "@/components/constellation";
import { ClaimList } from "@/components/home/home-sections";
import { SpokenLanguages, Topic } from "@/components/linguistics";
import { AgreementDemo, DependencyDemo, KanjiDemo, ValidatorDemo } from "@/components/linguistics-demos";
import { MorphemeBreakdown } from "@/components/morpheme-breakdown";
import { NounCases } from "@/components/noun-cases";
import { PageHeader } from "@/components/page-header";
import { Mark, Section } from "@/components/section";
import { TopicNav } from "@/components/topic-nav";
import { linguistics } from "@/lib/site";

export const metadata: Metadata = {
  title: "On language",
  description:
    "Morphology, syntax, agreement, typology, writing systems, and graded input: the linguistics behind Grammario and Lociros.",
};

const copy: Record<string, { summary: string; applied: Record<string, string> }> = {
  morphology: {
    summary: "How words are built from smaller pieces of meaning. Turkish stacks suffixes onto a stem, so one word can carry a whole English phrase.",
    applied: { grammario: "splits Turkish words into a root and labeled suffixes.", lociros: "reduces every word to its lemma and inflection." },
  },
  syntax: {
    summary: "Sentence structure as relations between words. I work in Universal Dependencies, so a subject means the same thing in Russian as in Italian.",
    applied: { grammario: "parses each sentence into a dependency tree.", lociros: "finds constructions a level forbids in the parse." },
  },
  agreement: {
    summary: "Some words must match each other, and some decide another word’s form. Italian agrees in gender and number; German and Russian verbs require a case.",
    applied: { grammario: "groups words that must match and flags mismatches.", lociros: "lists cases, participles and moods per level." },
  },
  typology: {
    summary: "Languages build meaning in different ways, and a pipeline built for one type handles the others badly.",
    applied: { grammario: "uses a separate analysis strategy per language family.", lociros: "uses a separate analyzer per language." },
  },
  "writing-systems": {
    summary: "A kanji’s reading depends on the word it sits in. Arabic is written right to left and usually omits short vowels.",
    applied: { lociros: "aligns each reading to its kanji and shows Arabic roots.", grammario: "covers Japanese conjugation and honorific register." },
  },
  "graded-input": {
    summary: "Reading helps most when the text sits just above what you know. Text labeled for beginners often uses grammar a beginner has not met.",
    applied: { lociros: "validates every passage against the level’s allowed grammar.", grammario: "scores sentence difficulty from the parse." },
  },
};

const demos: Record<string, { title: string; node: React.ReactNode }> = {
  morphology: { title: "Build bilmediysen, one suffix at a time", node: <MorphemeBreakdown /> },
  syntax: { title: "Same relations, different order and language", node: <DependencyDemo /> },
  agreement: { title: "Change one word, watch the others follow", node: <AgreementDemo /> },
  "writing-systems": { title: "One kanji, four readings", node: <KanjiDemo /> },
  "graded-input": { title: "The validator on a real draft", node: <ValidatorDemo /> },
};

export default function LanguagePage() {
  const navItems = [...linguistics.map((topic) => ({ id: topic.id, label: topic.title })), { id: "languages", label: "Languages" }];
  return (
    <>
      <PageHeader
        kicker="On language"
        title={
          <>
            Opinions, <i>held loosely.</i>
          </>
        }
        lead="I came to NLP through learning languages. Here is what I believe about learning them, and the linguistics my tools are built on."
      />

      <Section label="Beliefs" title={<>A few things I believe <Mark>about learning languages.</Mark></>}>
        <ClaimList />
        <NounCases className="mt-10" />
      </Section>

      <Section label="On the desk" title={<>Languages I read, write, <Mark>or parse.</Mark></>}>
        <Constellation />
      </Section>

      <Section
        label="The linguistics"
        title={<>What my tools <Mark>actually check.</Mark></>}
        className="pb-4"
      >
        <p className="max-w-[42rem] text-[1.25rem] leading-[1.45]">
          Six areas I have spent the most time with, each with a live demo and where it shows up in Grammario and Lociros.
        </p>
      </Section>
      <TopicNav items={navItems} />
      {linguistics.map((topic) => (
        <section key={topic.id} id={topic.id} className="wrap scroll-mt-28 border-b border-ink/20 py-12 sm:py-16">
          <Topic topic={topic} summary={copy[topic.id].summary} applied={copy[topic.id].applied} demo={demos[topic.id]} />
        </section>
      ))}
      <section id="languages" className="wrap scroll-mt-28 py-12 sm:py-16">
        <h2 className="mb-6 text-[clamp(2.25rem,4vw,3.25rem)]">Languages</h2>
        <SpokenLanguages />
      </section>
    </>
  );
}
