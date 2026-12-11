export const site = {
  name: "Matt Serdukoff",
  shortName: "Matt Serdukoff",
  cyrillicName: "Матвей Сердюков",
  role: "AI & software engineer",
  location: "Boston, MA",
  coordinates: "42.3601° N  71.0589° W",
  scope: "Boston metro or US-remote",
  status: "Open to roles",
  timezone: "America/New_York",
  email: "m.serdukoff@gmail.com",
  github: "https://github.com/mserdukoff",
  linkedin: "https://www.linkedin.com/in/matt-serdukoff-775030190/",
  x: "https://x.com/msrdkff",
  xHandle: "@msrdkff",
  metadata:
    "AI and software engineer shipping production LLM systems, retrieval pipelines, and full-stack products. AI Engineer / Full-Stack Developer at Hime building Wheelbase; creator of Grammario and Lociros. Pandas contributor. Based in Boston.",
  homepageLead:
    "AI Engineer / Full-Stack Developer at Hime, building Wheelbase: a multi-tenant dealership platform with hybrid vector search, a governed AI operations assistant, and a Go backend. Creator of Grammario and Lociros, two NLP products for language learners.",
  quote: "I refuse to ship something that kind of works.",
  homepageClose:
    "I build the whole path a feature travels: the schema and its security policies, the retrieval and ranking layer, the model call and its guardrails, the API, and the interface someone actually touches. Then I measure it. The Go rewrite of Wheelbase's backend cut database load by more than 80%; parallelizing Grammario's analysis pipeline took a nine-second wait down to four.",
  aboutClose:
    "My rule for AI work is structure first, model second. Grammario only lets the LLM explain grammar after a deterministic parser has already found it. Lociros never trusts a model's claim that a passage is A2; a morphological analyzer checks every word. Wheelbase's assistant can write SQL, but only inside a hardened Postgres function it cannot escape, and destructive writes wait for an approval token. Language models are powerful and unreliable, so I put them where their fluency helps and put hard checks where their mistakes would cost something.",
  aboutLanguages:
    "I speak Russian and study Italian, Turkish, German, Hebrew, and Japanese, and that is where the NLP work comes from. Knowing firsthand that Turkish stacks suffixes while Italian inflects is why Grammario runs a different analysis strategy per language family instead of one generic pipeline.",
} as const;

/**
 * Site map, in homepage order. Contact lives in the footer of every page.
 */
export const nav = [
  { id: "about", label: "About", href: "/about" },
  { id: "work", label: "Work", href: "/work" },
  { id: "language", label: "On language", href: "/language" },
  { id: "writing", label: "Writing", href: "/writing" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export type NavId = (typeof nav)[number]["id"];

/** Short "who I am" lines used on the homepage and the About page. */
export const intro = {
  headline: "Engineer by trade.",
  headlineEm: "Linguist by habit.",
  short:
    "I’m Matt, an AI and software engineer in Boston. I keep building tools about language because I can’t stop wondering how languages work.",
  body: [
    "I’m Matt, a software engineer in Boston. I keep building tools about language because I can’t stop wondering how languages work: why Russian puts so much meaning into the ends of words, how a Japanese verb carries politeness, what it really takes to read a page in a language you’re still learning.",
    "Days, I build AI products at Hime. Evenings, I’m working on a part-time MS in Applied Data Analytics at BU, drawing, or playing tennis.",
  ],
  facts: [
    { label: "Based", value: "Boston, MA" },
    { label: "Studying", value: "MS, BU" },
    { label: "Signs as", value: "MVS" },
    { label: "Status", value: "Open to roles" },
  ],
} as const;

/** Opinions on learning languages (homepage + /language). */
export const claims = [
  {
    title: "Grammar deserves an explanation, not a drill.",
    body: "Telling a learner a form is wrong isn’t teaching. Telling them why, and what a native speaker would hear instead, is.",
  },
  {
    title: "Read at your level, then one step past it.",
    body: "Most texts are either too easy to teach you anything or too hard to enjoy. The useful zone is narrow, and you can measure it.",
  },
  {
    title: "The hard part lives at the ends of words.",
    body: "In Russian, Turkish or Japanese, the stem is easy. The endings carry case, tense, politeness, and who did what to whom.",
  },
  {
    title: "Pick the variety you’ll actually live with.",
    body: "Why I chose European Portuguese over Brazilian.",
  },
] as const;

/** One Russian noun through its six cases, for the animated explainer. */
export const nounCases = [
  { end: "а", name: "Nominative", ru: "Книга на столе.", en: "The book is on the table." },
  { end: "и", name: "Genitive", ru: "У меня нет книги.", en: "I don’t have the book." },
  { end: "е", name: "Dative", ru: "Я рад книге.", en: "I’m glad about the book." },
  { end: "у", name: "Accusative", ru: "Я читаю книгу.", en: "I’m reading the book." },
  { end: "ой", name: "Instrumental", ru: "Я доволен книгой.", en: "I’m pleased with the book." },
  { end: "е", name: "Prepositional", ru: "Я думаю о книге.", en: "I’m thinking about the book." },
] as const;

/** The language constellation: [name, note, x (0-1), y (0-1)]. */
export const constellation = [
  { name: "Русский", note: "reading · building readers", x: 0.17, y: 0.27, lang: "ru" },
  { name: "日本語", note: "studying · building readers", x: 0.83, y: 0.27, lang: "ja" },
  { name: "Türkçe", note: "parsed", x: 0.5, y: 0.9, lang: "tr" },
  { name: "Español", note: "parsed", x: 0.5, y: 0.1, lang: "es" },
  { name: "Italiano", note: "parsed", x: 0.83, y: 0.75, lang: "it" },
  { name: "Deutsch", note: "parsed", x: 0.17, y: 0.75, lang: "de" },
] as const;

export const now = {
  date: "Dec 2026",
  items: [
    { pre: "Building", em: "Wheelbase", post: "with two friends" },
    { pre: "Studying for a", em: "BU MS", post: "part-time" },
  ],
} as const;

/** Off-the-clock tiles on /about. */
export const interests = [
  { id: "sketch", kicker: "Sketchbook", title: "Pencil drawings", body: "Graphite portraits and street studies, mostly from life." },
  { id: "court", kicker: "Court", title: "Tennis", body: "" },
  {
    id: "shelf",
    kicker: "Shelf",
    title: "Reading",
    body: "Serious nonfiction and literary fiction. I liked Crime and Punishment enough to build a retrieval system on it.",
  },
  { id: "tag", kicker: "Signature", title: "MVS", body: "My initials, as a graffiti tag." },
] as const;

/** Earlier work not covered by `experience`. */
export const freelance = {
  role: "Freelance software engineer",
  period: "~2 years",
  summary: "Client web and data work.",
} as const;

export const impact = [
  {
    value: "80%+",
    label: "less database load",
    detail:
      "Re-engineered Wheelbase's backend from Python/FastAPI to Go/Gin with zero breaking changes. Responses went sub-second.",
  },
  {
    value: "~217",
    label: "tRPC procedures",
    detail:
      "Across 35 domain routers, over a 66-table Postgres schema with Row Level Security on every table.",
  },
  {
    value: "0",
    label: "external API calls per VIN decode",
    detail:
      "Replaced a paid VIN API with an offline Go service over a ~2GB NHTSA database, with validation and auto-correction.",
  },
  {
    value: "60%",
    label: "faster translation turnaround",
    detail:
      "AWS Bedrock document pipelines for Massachusetts A&F, processing 200+ financial documents a month with layout-preserving PDF reconstruction.",
  },
  {
    value: "9s → 4s",
    label: "Grammario analysis latency",
    detail:
      "Parse, LLM explanation, and embedding run concurrently with asyncio.gather. The dependency tree itself renders in 300–500ms.",
  },
  {
    value: "Merged",
    label: "into pandas core",
    detail:
      "PR #64567 replaced a misleading plotting error with an accurate diagnostic, merged by a core maintainer without revisions.",
  },
] as const;

export const languages = [
  { name: "English", level: "Native", score: 100 },
  { name: "Russian", level: "Native", score: 88 },
  { name: "Italian", level: "Proficient", score: 68 },
  { name: "Turkish", level: "Proficient", score: 68 },
  { name: "German", level: "Basic", score: 32 },
  { name: "Hebrew", level: "Basic", score: 32 },
  { name: "Japanese", level: "Basic", score: 32 },
] as const;

export const experience = [
  {
    org: "Hime",
    product: "Wheelbase",
    role: "AI Engineer / Full-Stack Developer",
    period: "Jan 2024–Present",
    place: "Remote",
    href: "https://wheelbase.io",
    caseStudy: "/work/wheelbase",
    summary:
      "Own full-stack delivery of Wheelbase, a multi-tenant dealership operations platform, across a React/TypeScript front end, Go and Python APIs, and Supabase Postgres, shipped to web, Electron desktop, and an Expo mobile field app from one Turborepo monorepo.",
    highlights: [
      "Built production AI features: a natural-language-to-SQL operations assistant with risk-tiered write approval, vector-powered demand matching, and operational recommendations.",
      "Built hybrid inventory search over pgvector embeddings and Postgres full-text ranking, powering the IMX auction scoring system.",
      "Re-engineered backend services from Python/FastAPI to Go/Gin, cutting database load by 80%+ and bringing latency under a second with zero breaking changes.",
      "Designed tenant-scoped schemas and Row Level Security across 66 tables so isolation is enforced by Postgres, not application code.",
      "Replaced a paid VIN-decoding API with an offline Go service over a ~2GB NHTSA database, with validation and auto-correction.",
      "Built streaming CSV ETL for auction runlists with per-auction column mapping and 500-row batch writes, and set up GitHub Actions CI/CD with Docker and Nginx.",
      "Onboarded and mentored a new engineer through the monorepo, and turned requirements from finance and operations stakeholders into shipped features.",
    ],
    stack: ["Go", "TypeScript", "React 19", "tRPC", "Supabase", "pgvector", "Electron", "Expo", "Docker"],
  },
  {
    org: "Massachusetts Executive Office for Administration and Finance",
    product: null,
    role: "AI Engineering & Data Science Intern",
    period: "Mar–Sep 2025",
    place: "Boston, MA",
    href: null,
    caseStudy: null,
    summary:
      "Built AI-assisted document workflows for state government, where output had to be accurate, traceable, and usable by non-technical staff.",
    highlights: [
      "Automated multilingual translation of 200+ financial documents a month with AWS Bedrock and AWS Translate.",
      "Cut translation turnaround by 60% while preserving layout, deconstructing and rebuilding PDF structure with borb and PyMuPDF.",
      "Worked directly with cross-functional government stakeholders to deliver production-grade workflows with high accuracy requirements.",
    ],
    stack: ["Python", "AWS Bedrock", "AWS Translate", "PyMuPDF", "borb"],
  },
] as const;

export const education = [
  {
    school: "Boston University",
    degree: "M.S. Applied Data Analytics, AI & Machine Learning concentration",
    period: "2026–2028 (expected)",
    note: "Part-time, alongside statistics and data analytics.",
  },
  {
    school: "University of Massachusetts Lowell",
    degree: "B.S. Computer Science, Data Science concentration",
    period: "2019–2024",
    note: "Operating Systems, Databases, Computer Architecture, Artificial Intelligence, Natural Language Processing, Analysis of Algorithms, Data Structures.",
  },
] as const;

export const certifications = [
  { name: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI" },
  { name: "Natural Language Processing", issuer: "DeepLearning.AI" },
  { name: "Programming with Google Go", issuer: "University of California, Irvine" },
] as const;

export const skills = [
  {
    area: "AI & LLM systems",
    proof:
      "Production RAG ranking at Wheelbase, eight structured-output LLM services in Grammario, governed natural-language SQL, AWS Bedrock pipelines in government.",
    tools: [
      "RAG",
      "Hybrid retrieval",
      "Embedding pipelines",
      "Prompt engineering",
      "Structured JSON outputs",
      "OpenRouter",
      "OpenAI",
      "Anthropic Claude",
      "AWS Bedrock",
    ],
  },
  {
    area: "NLP",
    proof:
      "Dependency parsing and morphology across six languages, CEFR scoring from engineered features, analyzer-validated LLM generation.",
    tools: [
      "spaCy",
      "Stanza",
      "sentence-transformers",
      "Sudachi",
      "pymorphy3",
      "CAMeL Tools",
      "NLTK",
      "Universal Dependencies",
    ],
  },
  {
    area: "Machine learning & data",
    proof:
      "MLflow-tracked models served behind FastAPI, CNNs exported to Core ML, pipelines over 177K+ records and streaming ETL.",
    tools: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "MLflow",
      "pandas",
      "NumPy",
      "Core ML",
      "ETL / streaming ingestion",
    ],
  },
  {
    area: "Backend & databases",
    proof:
      "A Go service that cut DB load 80%+, a 66-table RLS schema, pgvector search, Redis caching layers.",
    tools: [
      "Go / Gin",
      "Python / FastAPI",
      "PostgreSQL",
      "Supabase",
      "pgvector",
      "Redis",
      "SQLite",
      "tRPC",
      "REST",
    ],
  },
  {
    area: "Frontend & apps",
    proof:
      "A 68-route React 19 app, an Electron desktop shell running tRPC over IPC, an Expo field app with a custom native VIN scanner.",
    tools: [
      "TypeScript",
      "React",
      "Next.js",
      "TanStack",
      "Tailwind CSS",
      "Electron",
      "Expo / React Native",
      "Yjs",
      "ReactFlow",
    ],
  },
  {
    area: "Infrastructure",
    proof:
      "Per-service Docker images behind Nginx, path-filtered GitHub Actions deploys, serverless background jobs on Vercel.",
    tools: [
      "Docker",
      "Nginx",
      "GitHub Actions",
      "AWS",
      "Vercel",
      "DigitalOcean",
      "Dokploy",
      "MinIO",
      "Stripe",
    ],
  },
] as const;

export const programmingLanguages = [
  "Python",
  "Go",
  "SQL",
  "TypeScript",
  "C / C++",
  "Bash",
  "R",
] as const;

export const openSource = {
  repo: "pandas-dev/pandas",
  title: "BUG: clear error for hist/box with duplicate column names",
  pr: 64567,
  href: "https://github.com/pandas-dev/pandas/pull/64567",
  issue: 64546,
  issueHref: "https://github.com/pandas-dev/pandas/issues/64546",
  merged: "2026-03-22",
  mergedBy: "jbrockmendel",
  diff: "+11 / −0",
  before: `df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
df.columns = ["a", "a"]

df.plot.hist()
# TypeError: no numeric data to plot`,
  fix: `if isinstance(data, ABCDataFrame):
    if self._kind in ("hist", "box") and not data.columns.is_unique:
        raise ValueError("plotting requires unique column names")`,
  after: `df.plot.hist()
# ValueError: plotting requires unique column names`,
  story: [
    "Plotting a frame with duplicate column names told you there was no numeric data, even when every column was numeric. The real cause was in MPLPlot.__init__: with non-unique labels, data[col] returns a DataFrame instead of a Series, is_numeric_dtype says False, and every column is silently filtered out.",
    "Real duplicate-column support would mean reworking label-based indexing across the plotting pipeline, which the issue itself flagged as a much larger job. So I scoped it: a guard clause before any filtering, and a parametrized regression test for both plot kinds. It merged as submitted.",
  ],
} as const;

/** One-line project descriptions for the homepage tiles and the share image. */
export const taglines: Record<string, string> = {
  wheelbase: "Auction intelligence for dealers",
  lociros: "Graded readers, checked by analyzers",
  grammario: "Grammar analysis, six languages",
  purser: "Changelog drafts from merged PRs",
  "skin-cancer-cnn": "Skin-lesion CNN, exported to Core ML",
  procmon: "htop-style process monitor in C++",
  "global-terrorism-visualization": "WebGL globe over 177,000+ GTD records",
  "teen-phone-addiction": "Random forest, tracked in MLflow, served by FastAPI",
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  featured: boolean;
  href?: string;
  repo?: string;
  caseStudy?: string;
  blurb?: string;
  summary: string;
  highlights?: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "wheelbase",
    title: "Wheelbase",
    period: "2024–Present",
    featured: true,
    href: "https://wheelbase.io",
    caseStudy: "/work/wheelbase",
    blurb:
      "Auction intelligence, inventory, and recon for used-car dealers. Hybrid vector search ranks every auction car against real inventory gaps; a governed AI assistant runs the rest.",
    summary:
      "A multi-tenant dealership platform built from zero: auction runlist scoring, offline VIN decoding, a configurable recon pipeline, real-time collaborative documents, and an AI operations assistant, spanning a web app, Electron desktop shell, and Expo mobile field app in one Turborepo monorepo.",
    highlights: [
      "IMX scoring: every auction car ranked against real inventory gaps",
      "Natural-language SQL inside a hardened, tenant-scoped Postgres function",
      "Python → Go rewrite: 80%+ less DB load, sub-second responses",
    ],
    stack: [
      "TypeScript",
      "React",
      "TanStack Start",
      "tRPC",
      "Go",
      "Electron",
      "Expo",
      "Supabase",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    slug: "lociros",
    title: "Lociros",
    period: "2026",
    featured: true,
    href: "https://lociros.com",
    repo: "https://github.com/mserdukoff/lociros",
    caseStudy: "/work/lociros",
    blurb:
      "Graded readers where A2 is actually A2. Every passage is checked by a morphological analyzer before you read it.",
    summary:
      "Graded readers in Japanese, Arabic, Italian, and Russian, A1–B2. An LLM drafts each passage under per-level grammar rules, then a real analyzer (Sudachi, CAMeL Tools, spaCy, pymorphy3) checks every word and construction and forces a rewrite when something is over level. Tap any word for reading, grammar, gloss, kanji with stroke order, or the Arabic root. Rating each text moves your placement and picks the next passage from the words you have already seen.",
    highlights: [
      "CEFR rules live in JSON, enforced by validators",
      "Kanji engine over ~13,100 KANJIDIC2 characters",
      "pytest suites that never call the LLM",
    ],
    stack: [
      "Next.js",
      "FastAPI",
      "Sudachi",
      "CAMeL Tools",
      "spaCy",
      "pymorphy3",
      "Supabase",
      "OpenRouter",
    ],
  },
  {
    slug: "grammario",
    title: "Grammario",
    period: "2024–Present",
    featured: true,
    href: "https://grammario.ai",
    caseStudy: "/work/grammario",
    blurb:
      "Click a sentence. See the structure. Universal Dependencies first, AI explanation second.",
    summary:
      "A syntactic grammar analyzer for six languages, with dual NLP engines, sentence embeddings for similarity search, CEFR difficulty scoring, and a full teacher/student class platform behind a gamified learning experience. Built entirely solo, with Stripe subscriptions live in production. It is the tool I wanted when every language app treated grammar as streak maintenance.",
    highlights: [
      "Deterministic parse first, LLM explanation second",
      "Parallel NLP, LLM, and embedding inference: 9s → 4s",
      "Live teacher quizzes over Supabase Realtime",
    ],
    stack: [
      "spaCy",
      "Stanza",
      "FastAPI",
      "Next.js",
      "Supabase",
      "pgvector",
      "Redis",
      "OpenAI API",
    ],
  },
  {
    slug: "purser",
    title: "Purser",
    period: "2026",
    featured: false,
    summary:
      "A read-only GitHub App that turns each merged pull request into a reviewed changelog draft: dependency bumps and CI-only diffs are filtered out before any model call, then one Claude call writes a customer-facing note, a technical note, a category, and a confidence score. Approved entries push to Slack and an in-app launcher widget, with Stripe plans and Upstash QStash jobs so it runs serverless on Vercel.",
    highlights: [
      "Never stores diffs; installation tokens minted per request",
      "Breaking changes always wait for a human",
      "One job path: QStash in production, after() locally",
    ],
    stack: [
      "Next.js",
      "Supabase",
      "GitHub Apps",
      "Upstash QStash",
      "Anthropic API",
      "Stripe",
      "TypeScript",
    ],
  },
  {
    slug: "global-terrorism-visualization",
    title: "Global Terrorism Visualization",
    period: "Completed",
    featured: false,
    summary:
      "Interactive WebGL globe over 177,000+ records from the Global Terrorism Database (1970–2017), plus a seven-view analytics dashboard covering trends, regions, attack types, targets, weapons, and hotspots.",
    highlights: [
      "Pandas cleaning pipeline: coordinates, NaN imputation, type coercion",
      "8-endpoint FastAPI with analytical aggregations",
      "Sampled to 5,000 points to keep the globe smooth",
    ],
    stack: ["React", "Globe.gl", "FastAPI", "Pandas", "Vite", "Docker"],
  },
  {
    slug: "teen-phone-addiction",
    title: "Teen Phone Addiction Prediction",
    period: "Completed",
    featured: false,
    summary:
      "Random forest regressor predicting adolescent phone-addiction risk from behavioral survey data, tracked with MLflow and served through a FastAPI endpoint that always loads the latest registered model, with a Streamlit dashboard for exploration and live prediction.",
    highlights: [
      "Every run logs params, seven metrics, and the model artifact",
      "API auto-serves the newest registered model",
      "Streamlit EDA and feature-importance playground",
    ],
    stack: ["Python", "scikit-learn", "MLflow", "FastAPI", "Streamlit"],
  },
  {
    slug: "skin-cancer-cnn",
    title: "SkinGuard",
    period: "Completed",
    featured: false,
    summary:
      "Binary skin-lesion classifier (benign vs. malignant) trained on 10,015 HAM10000 dermatoscopic images, with four training pipelines across TensorFlow and PyTorch and export to Apple Core ML for on-device iOS/macOS inference.",
    highlights: [
      "Custom CNNs, class-balanced 224×224 pipeline",
      "MLflow tracking of per-epoch loss and accuracy",
      "Core ML .mlpackage export via coremltools",
    ],
    stack: ["TensorFlow", "PyTorch", "coremltools", "MLflow", "scikit-learn"],
  },
  {
    slug: "procmon",
    title: "Procmon",
    period: "Completed",
    featured: false,
    repo: "https://github.com/mserdukoff/procmon",
    summary:
      "A minimal, htop-inspired process monitor in C++17 with an ncurses UI, reading live process data straight from the Linux /proc filesystem and refreshing every second.",
    highlights: [
      "Process / System / UI layers composed by dependency injection",
      "POSIX directory traversal to enumerate PIDs",
      "cmdline → comm → [unknown] fallback for kernel threads",
    ],
    stack: ["C++17", "ncurses", "POSIX", "procfs"],
  },
];

export const grammarioLanguages = [
  {
    code: "IT",
    name: "Italian",
    note: "Agreement clusters, fusional morphology",
  },
  {
    code: "DE",
    name: "German",
    note: "Case governance, verb-bracket structures",
  },
  {
    code: "RU",
    name: "Russian",
    note: "Six-case system, aspect pairs",
  },
  {
    code: "TR",
    name: "Turkish",
    note: "Agglutinative X-Ray, suffix decomposition",
  },
  {
    code: "ES",
    name: "Spanish",
    note: "Agreement clusters, ser/estar distinction",
  },
  {
    code: "JA",
    name: "Japanese",
    note: "Verb and adjective conjugation, honorific register",
  },
] as const;

export type LinguisticsTopic = {
  id: string;
  title: string;
  summary: string;
  examples: { text: string; lang: string; dir?: "rtl"; gloss: string }[];
  applied: { project: "grammario" | "lociros"; body: string }[];
};

export const linguisticsLead =
  "I came to NLP through learning languages. These are the parts of linguistics I have spent the most time with, and where each one shows up in Grammario and Lociros.";

export const linguistics: LinguisticsTopic[] = [
  {
    id: "morphology",
    title: "Morphology",
    summary:
      "How words are built from smaller pieces of meaning. Turkish stacks suffixes onto a stem, so one word can carry what English spreads across a whole phrase, and every suffix shifts its vowel to match the stem.",
    examples: [
      { text: "ev·ler·iniz·den", lang: "tr", gloss: "house · plural · your · from = “from your houses”" },
    ],
    applied: [
      {
        project: "grammario",
        body: "Turkish words are split into a root and labeled suffixes, so a learner sees how bilmediysen is assembled instead of memorizing it whole.",
      },
      {
        project: "lociros",
        body: "Sudachi and pymorphy3 reduce every word to its lemma and inflection. That analysis is what the level validator checks and what the reader shows when you tap a word.",
      },
    ],
  },
  {
    id: "syntax",
    title: "Syntax and dependencies",
    summary:
      "Sentence structure as relations between words: which word heads a clause and which words depend on it. I work in Universal Dependencies, an annotation scheme shared across languages, so a subject or an object means the same thing in Russian as in Italian.",
    examples: [],
    applied: [
      {
        project: "grammario",
        body: "spaCy, with Stanza as a fallback, parses each sentence into a dependency tree before any model is involved. Click a word for its role, lemma, and features.",
      },
      {
        project: "lociros",
        body: "Constructions a level forbids, like Japanese relative clauses or Russian который-clauses, are found in the analysis rather than guessed from the text.",
      },
    ],
  },
  {
    id: "agreement",
    title: "Agreement and case",
    summary:
      "Some words must match each other, and some words decide another word’s form. Italian and Spanish agree in gender and number. In German and Russian, verbs and prepositions require a particular case.",
    examples: [],
    applied: [
      {
        project: "grammario",
        body: "Agreement clusters group the words that must match in Italian and Spanish, governance shows which word demands which case in German and Russian, and rule-based checks flag a mismatch.",
      },
      {
        project: "lociros",
        body: "Cases, participles, and moods are listed per level, so an A2 Russian passage only uses the cases an A2 reader has met.",
      },
    ],
  },
  {
    id: "typology",
    title: "Typology",
    summary:
      "Languages build meaning in different ways. Turkish is agglutinative, with one suffix per meaning. Italian is fusional, with one ending carrying several. Arabic builds words by placing a consonant root into patterns. A pipeline built for one type handles the others badly.",
    examples: [
      { text: "evlerinizden", lang: "tr", gloss: "agglutinative: four pieces, four meanings" },
      { text: "andata", lang: "it", gloss: "fusional: -a marks feminine and singular at once" },
      { text: "كِتَاب · مَكْتَبَة", lang: "ar", dir: "rtl", gloss: "root and pattern: k-t-b gives kitāb “book” and maktaba “library”" },
    ],
    applied: [
      {
        project: "grammario",
        body: "Each language family gets its own analysis strategy instead of one engine for all six languages.",
      },
      {
        project: "lociros",
        body: "Each language gets its own analyzer: Sudachi for Japanese, CAMeL Tools for Arabic, spaCy for Italian, and razdel with pymorphy3 for Russian.",
      },
    ],
  },
  {
    id: "writing-systems",
    title: "Writing systems",
    summary:
      "Japanese mixes kanji with two syllabaries, and a kanji’s reading depends on the word it sits in. Arabic is written right to left and usually leaves out short vowels, so the root and pattern carry much of the reading.",
    examples: [
      { text: "市場", lang: "ja", gloss: "しじょう: 市 is read し and 場 is read じょう in this word" },
    ],
    applied: [
      {
        project: "lociros",
        body: "Tapping a Japanese word aligns each reading to its kanji, with stroke order from KanjiVG. Tapping an Arabic word shows its root and verb form.",
      },
      {
        project: "grammario",
        body: "Japanese analysis covers verb and adjective conjugation and honorific register, which a word-by-word gloss would miss.",
      },
    ],
  },
  {
    id: "graded-input",
    title: "Graded input and CEFR",
    summary:
      "Reading helps most when the text sits just above what you already know. CEFR describes levels from A1 to C2, but text labeled for beginners often uses grammar a beginner has not learned yet.",
    examples: [],
    applied: [
      {
        project: "lociros",
        body: "Each level’s allowed grammar lives in JSON per language. A validator checks every generated passage and sends it back for a rewrite when it goes over level.",
      },
      {
        project: "grammario",
        body: "Sentences get a CEFR difficulty score from features of the parse, like tree depth, subordination, and morphological complexity.",
      },
    ],
  },
];

export type JournalPost = {
  slug: string;
  date: string;
  title: string;
  gist: string;
  body: string[];
};

export const journal: JournalPost[] = [
  {
    slug: "grammario-where-things-stand",
    date: "2026-04-19",
    title: "Grammario: Where Things Stand",
    gist: "v1.0 features, teacher suite, Japanese, Learn section. Honest about building solo.",
    body: [
      "I am working on Grammario more than ever. What started as a passion project is something I might actually market. That shift is real, and it is still not finished.",
      "v1.0, as of this writing: an interactive SVG dependency tree. Click a word and you get POS, lemma, case, tense, and the dependency relation. Sentence similarity via embeddings, so after analysis you can see something from your own history that is structurally close, with a note explaining the link. A Learn section organized by CEFR, A1 through C2, that ties topics back to the analyzer. Japanese is in progress, being refined, not broadly shipped.",
      "The teacher suite is still in active development: classes, shareable join codes, quizzes, Kahoot-style live sessions, assigned reading, writing prompts with AI feedback, class-wide error pattern analytics.",
      "Features under consideration, not committed: Sentence Remix, a word-frequency overlay on the tree, paragraph mode, a personal grammar library, vocabulary-in-context flashcards that keep the structure the word came from.",
      "Building this entirely alone is freeing and overwhelming in equal measure. Wheelbase still takes precedence when the two conflict.",
    ],
  },
  {
    slug: "new-grammario-method",
    date: "2025-12-17",
    title: "Why I'm Changing Everything: The New Grammario Method",
    gist: "Structural-First Analysis. Analyst, Strategist, Tutor. Language-family strategies.",
    body: [
      "Earlier Grammario asked a language model to identify grammar. The output was fluent. It was also unreliable. I will not ship a tool that kind of works.",
      "The rebuild is Structural-First Analysis. Three layers, in order.",
      "Analyst: spaCy parses via Universal Dependencies. Lemmatization, POS tags, and dependency arcs come out deterministically. No model hallucination at this layer.",
      "Strategist: language-specific post-processing. Turkish gets an X-Ray view. It is agglutinative, stacking meanings like LEGO, so the view explodes a word such as evlerinizden into plural, possessive, and case. German and Russian get governance: which verb demands dative or accusative. Italian and Spanish get agreement clusters, visually grouping words that must match in gender and number.",
      "Tutor: only after the structure is known does the AI explain it in natural language. The grammar is already on the page, and the model teaches from that open book.",
      "The design tension is linguistic rigor versus a uniform UX. Languages differ in how they build meaning, so each one needed its own analysis strategy.",
    ],
  },
  {
    slug: "grammario-down",
    date: "2025-10-10",
    title: "Grammario Down",
    gist: "Backend maintenance. Analysis API temporarily down.",
    body: [
      "The analysis API is down while I make backend changes. I would rather take it offline than leave a half-working parser in the world.",
      "If you hit grammario.ai and analysis fails, that is this. It will come back when the new path is actually correct.",
    ],
  },
  {
    slug: "thoughts-on-go",
    date: "2025-09-13",
    title: "My Thoughts on Go",
    gist: "Pointer and method-receiver syntax versus C/C++. Automatic struct dereference.",
    body: [
      "I started learning Go after a Wheelbase ingestion path in Python got too slow. The language itself is the part I keep thinking about.",
      "I like the method-receiver syntax. Pass-by-value versus a *Bank receiver makes the mutation story obvious in a way C++ sometimes buries. And Go's automatic struct pointer dereference is a small, precise detail that feels like the language is paying attention.",
      "For a class of backend work I am already doing, it is simply the better tool.",
    ],
  },
  {
    slug: "new-challenges-new-languages",
    date: "2025-08-31",
    title: "New Challenges and New Languages",
    gist: "Wheelbase ingestion was too slow in Python/FastAPI. Fixed, then started learning Go.",
    body: [
      "A core Wheelbase feature populated the database with thousands of entries and took up to two minutes. After finding the problem in the FastAPI/Python backend, the same process dropped to about 5–25 seconds depending on volume, from 500 to 5,000 cars.",
      "That was the prompt to learn Go as a potential backend language for Wheelbase. I took the Google Go Programming Specialization. Performance work has a way of making you honest about the runtime you chose.",
    ],
  },
  {
    slug: "grammario-new-ui",
    date: "2025-08-28",
    title: "Grammario has a New UI",
    gist: "Scrapped the canvas of cards. Sentence at the top, click a word for info.",
    body: [
      "I scrapped the old freely-movable connected cards on a gridded canvas. It looked clever. It was not how anyone actually reads a sentence.",
      "The new layout puts the sentence at the top. Click a word, see the information. Structure first, chrome second.",
    ],
  },
  {
    slug: "grammario-youtube",
    date: "2025-03-06",
    title: "Grammario & YouTube",
    gist: "Hosting issues. Wheelbase takes precedence. Plans for a C programming series.",
    body: [
      "Backend hosting issues made the sentence-analysis API undeployable for a stretch. Wheelbase takes precedence when the two conflict. That is the honest order.",
      "I am also planning a C programming YouTube series, starting from the basics. Teaching increases knowledge. Daniel Bourke's PyTorch course is the influence: C as the guts of programming without dropping all the way to assembly.",
    ],
  },
  {
    slug: "grammario-v0",
    date: "2025-01-01",
    title: "Grammario Update 1/1/25",
    gist: "v0.1.0 live.",
    body: [
      "v0.1.0 is live. Bare, unpolished, basic functionality shown to the world. Shipping something that works at a small scale beats waiting for a perfect engine that exists only in notes.",
    ],
  },
  {
    slug: "grammario-json-breakthrough",
    date: "2024-12-29",
    title: "Grammario Project Update 12/29/24",
    gist: "Prompt engineering breakthrough. Structured JSON for sentences.",
    body: [
      "A prompt-engineering breakthrough: structured JSON output for sentences, covering lemma, POS, tense, and a relationship matrix. Design drawings exist. This is still the LLM-first era of the project, before I rebuilt around deterministic parse.",
      "The instinct was already right: grammar as structure you can inspect.",
    ],
  },
  {
    slug: "grammario-wont-ship-half",
    date: "2024-11-01",
    title: "Grammario Update 11/1/24",
    gist: "Prompt engineering still inconsistent. Will not ship half-working.",
    body: [
      "Prompt engineering is not yet consistent enough. I refuse to ship something that kind of works.",
      "I am also considering expanding from a grammar breakdown into a full language-learning web app aimed at enthusiasts, not streak-chasers. The apps I have used treat grammar as maintenance. I want understanding.",
    ],
  },
  {
    slug: "grammario-september-experiments",
    date: "2024-09-19",
    title: "Grammario Update, September 19, 2024",
    gist: "OpenAI versus Stanza plus custom suffix tests for Italian and Turkish.",
    body: [
      "Experiments: OpenAI API for Italian and Turkish, and Stanza plus custom suffix extraction for Turkish. The Stanza path was more flexible for Turkish suffixes. The goal is a robust web app people can actually use.",
    ],
  },
  {
    slug: "grammario-background",
    date: "2024-09-17",
    title: "Grammario Project Background",
    gist: "Origin story. Language-learning hobby. Example sentence breakdown.",
    body: [
      "Language learning is a core hobby. Across Duolingo, LingQ, textbooks, and tutors, grammar was always explained as rules to memorize, not structures to see. When I analyzed a sentence in my head, I was drawing relationships. No tool reflected that.",
      "Example: Italian L'ho fatta parlare in italiano. Pronoun, auxiliary, agreeing past participle, infinitive, preposition, noun. Grammar is the hard part of language learning. NLP can make the structure visible.",
      "That is the origin. Everything after this is me trying to make that drawing real.",
    ],
  },
];

export const wheelbaseIngestion = {
  data: [
    { stage: "Before", seconds: 120 },
    { stage: "After", seconds: 15 },
  ],
} as const;

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function getJournal(slug: string) {
  return journal.find((post) => post.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Per-project accent hue. Apply the returned class (`hue-ochre|clay|sage|pine`) to a card or section. */
export const projectHue: Record<string, "ochre" | "clay" | "sage" | "pine"> = {
  wheelbase: "ochre",
  lociros: "clay",
  grammario: "sage",
};

export function hueClass(slug: string) {
  return `hue-${projectHue[slug] ?? "pine"}`;
}
