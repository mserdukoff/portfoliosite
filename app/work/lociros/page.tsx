import type { Metadata } from "next";
import { CaseHead, CaseNext, CaseSection, CaseShot, Defs, Points, Specimen } from "@/components/case/case-kit";
import { GithubIcon } from "@/components/ui/brand-icons";

export const metadata: Metadata = {
  title: "Lociros",
  description:
    "Engineering case study: graded readers in Japanese, Arabic, Italian, and Russian where an LLM drafts each passage and a morphological analyzer checks every word against CEFR rules before anyone reads it.",
};

const pipeline = [
  ["Constrain", "The prompt carries the level's grammar rules and every word allowed at or below it."],
  ["Analyze", "The draft is tokenized by a real analyzer for its language: lemma, part of speech, inflection, reading."],
  ["Validate", "Rules in JSON score over-level words and forbidden constructions. Nothing is taken on the model's word."],
  ["Rewrite", "A failing draft goes back with its flags, at a lower temperature. The less severe attempt is kept."],
  ["Quarantine", "A draft that still fails is stored for review and never reaches the shelf."],
] as const;

const languages = [
  { name: "Japanese", analyzer: "Sudachi", catches: "て-form, ている, relative clauses, keigo" },
  { name: "Arabic", analyzer: "CAMeL Tools", catches: "past tense, إنّ, derived Forms II–X, the passive", lang: "ar" },
  { name: "Italian", analyzer: "spaCy", catches: "congiuntivo, gerundio, passato remoto" },
  { name: "Russian", analyzer: "razdel + pymorphy3", catches: "extra cases, participles, бы, который-clauses" },
];

const learner = [
  {
    title: "Placement by reading",
    body: "One short passage per band from A1, four questions each, climbing while the reader gets three of four right. After 30 days away, the shelf offers the ladder again from the old band.",
  },
  {
    title: "Ratings that move slowly",
    body: "Three too-easy or too-hard ratings in a row move placement one CEFR step. Just right clears the streak, so one bad day does not reshuffle the shelf.",
  },
  {
    title: "New versus known",
    body: "Every card on the shelf counts content words you have already met against new ones, by token.",
  },
  {
    title: "What to read next",
    body: "Unread, calibration-passed passages at your level first, then one up, then one down. Texts that reuse words you tapped for a gloss rank higher.",
  },
];

function Flagged({ children }: { children: React.ReactNode }) {
  return (
    <mark className="bg-transparent px-0.5 text-seal underline decoration-seal decoration-wavy underline-offset-[6px]">
      {children}
    </mark>
  );
}

export default function LocirosPage() {
  return (
    <article>
      <CaseHead
        slug="lociros"
        title="Lociros"
        lead="Graded readers where A2 is actually A2, in Japanese, Arabic, Italian, and Russian."
        meta="Sole developer · 2026 · Next.js, FastAPI, Supabase, Sudachi, CAMeL Tools, spaCy, pymorphy3"
        links={[
          { href: "https://lociros.com", label: "Visit site" },
          { href: "https://github.com/mserdukoff/lociros", label: "Source", icon: <GithubIcon aria-hidden /> },
        ]}
      />
      <CaseShot
        src="/lociros-preview.png"
        alt="Lociros homepage: Graded readers where A2 is actually A2, beside an A2 Japanese passage with one word tapped open for its reading and grammar"
        width={1650}
        height={904}
      />

      <div className="pt-8">
        <CaseSection title="Every draft gets checked">
          <p>
            Ask a model for beginner text and it reaches for grammar a beginner has not met yet, so Lociros treats the
            CEFR level as a constraint it can check. A validator decides what level a draft is; the model never grades
            its own writing.
          </p>
          <Specimen caption="Write A1 Japanese about a morning at the market. The draft and rewrite are real validator output: て-form and ている are off the table at A1, and the polite present passes.">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <span className="label">Draft</span>
                <p lang="ja" className="mt-1.5 text-[1.375rem] leading-[1.6] text-ink [word-break:auto-phrase]">
                  毎朝、市場に<Flagged>行って</Flagged>、魚を<Flagged>買っています</Flagged>。
                </p>
                <p className="label mt-2 text-seal">Fails A1</p>
              </div>
              <div>
                <span className="label">Rewrite</span>
                <p lang="ja" className="mt-1.5 text-[1.375rem] leading-[1.6] text-ink [word-break:auto-phrase]">
                  毎朝、市場に行きます。そして、魚を買います。
                </p>
                <p className="mt-1 text-[0.9375rem]">Every morning I go to the market. Then I buy fish.</p>
                <p className="label mt-1 text-ink">Passes A1, shelved</p>
              </div>
            </div>
          </Specimen>
          <ol>
            {pipeline.map(([step, detail]) => (
              <li key={step}>
                <strong>{step}.</strong> {detail}
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection title="One analyzer per language">
          <p>
            Each language drifts upward in its own way, so each gets its own analyzer and its own rules. CEFR levels
            live in hand-edited JSON per language, with allowed cases, tenses, and constructions and a cap on
            over-level words.
          </p>
          <ul>
            {languages.map((l) => (
              <li key={l.name}>
                <strong>{l.name}</strong> ({l.analyzer}): {l.lang ? <span lang={l.lang}>{l.catches}</span> : l.catches}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection title="Every word arrives analyzed">
          <p>
            The reader is built on the same analysis the validator used. Tap a word for its lemma, level, grammar, and
            gloss. Japanese words break into kanji with each reading aligned to its character, and Arabic words show
            their root and verb form.
          </p>
          <Specimen caption="Kanji details come from a bundled KANJIDIC2 lexicon of about 13,100 characters; stroke order animates from KanjiVG.">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <ruby lang="ja" className="text-5xl text-ink">
                市場<rt className="text-[12px] text-mute">しじょう</rt>
              </ruby>
              <span className="text-lg text-ink">market</span>
              <span className="label">noun / A2</span>
            </div>
            <p className="mt-3 text-[0.9375rem]">
              <span lang="ja" className="text-ink">市</span> <span lang="ja">し</span>, market, city, town (5 strokes,
              JLPT N3). <span lang="ja" className="text-ink">場</span> <span lang="ja">じょう</span>, location, place
              (12 strokes, JLPT N4).
            </p>
          </Specimen>
        </CaseSection>

        <CaseSection title="A level that follows the reader">
          <Defs items={learner} />
        </CaseSection>

        <CaseSection title="Slow on purpose, safe to run">
          <p>
            Writing, analyzing, maybe rewriting, and translating a passage takes 20 to 40 seconds, so generation runs as
            a background job the client polls instead of a request that holds a connection open.
          </p>
          <Points
            items={[
              "The pytest suites never call the LLM. Validators are tested on fixed sentences: て-form fails A1 and passes A2, congiuntivo fails B1 and passes B2.",
              "Guests get a device id, a placement read, and one passage. Signing up moves that progress onto a Supabase account.",
              "FastAPI runs as two replicas behind nginx with a rolling restart and a one-command rollback. The Next.js frontend and admin app are on Vercel.",
              "Generation is capped per account each month and rate limited per caller and per IP.",
            ]}
          />
        </CaseSection>
      </div>

      <CaseNext href="/work/grammario" title="Grammario" slug="grammario" />
    </article>
  );
}
