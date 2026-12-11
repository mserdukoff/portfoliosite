import type { Metadata } from "next";
import Link from "next/link";
import { CaseHead, CaseNext, CaseSection, CaseShot, Defs, Points, Specimen } from "@/components/case/case-kit";

export const metadata: Metadata = {
  title: "Wheelbase",
  description:
    "Engineering case study: a multi-tenant dealership platform with retrieval-based auction ranking, a governed AI operations assistant, offline VIN decoding, and a Go backend shipped to web, desktop, and mobile.",
};

const topology = [
  ["/", "Frontend", "TanStack Start SSR, React 19, tRPC"],
  ["/landing", "Landing", "Vite static, waitlist and onboarding"],
  ["/api/backend/*", "Go API", "Gin, CGO + 2GB SQLite, MinIO, Remotion"],
  ["/_agent", "Agent proxy", "Bun to the OpenClaw runtime and plugins"],
];

const decisions = [
  {
    title: "Streaming ETL that cleans up after itself",
    body: "Auction runlists stream row by row at constant memory, with per-auction column mappings in Supabase. Inserts go in 500-row batches; if linking cars to the runlist fails, the inserted cars are deleted.",
  },
  {
    title: "One API, two transports",
    body: "tRPC procedures are split into a shared router that works over HTTP and Electron IPC, and a cloud-only router for embeddings and heavy compute. The desktop app runs the shared API in-process.",
  },
  {
    title: "A desktop app that supervises its own runtime",
    body: "The Electron main process spawns the bundled Go binary, launches the OpenClaw agent with loopback-only auth, and manages Chrome for Testing for browser automation.",
  },
  {
    title: "Collaboration without a collaboration server",
    body: "The document vault uses TipTap with Yjs CRDTs over Supabase Realtime, with autosave, version history, and point-in-time restore.",
  },
  {
    title: "Secrets outside application tables",
    body: "Each user's OpenRouter key is encrypted in Supabase Vault and minted and revoked through Vault RPCs, so keys never appear in an application query.",
  },
  {
    title: "Isolation enforced by the database",
    body: "Every core table carries tenant_id, and RLS binds auth.uid() to the user's tenant inside Postgres. The mobile app talks to Supabase directly with RLS as its only boundary.",
  },
];

export default function WheelbasePage() {
  return (
    <article>
      <CaseHead
        slug="wheelbase"
        title="Wheelbase"
        lead="A multi-tenant dealership platform with an AI operations assistant, built at the pace of a live auction floor."
        meta="AI Engineer / Full-Stack Developer at Hime · Jan 2024–Present · Go, TypeScript, React, Supabase, Electron, Expo"
        links={[{ href: "https://wheelbase.io", label: "Visit site" }]}
      />
      <CaseShot
        src="/wheelbase-preview.png"
        alt="Wheelbase homepage: The hardest worker in the car business"
        width={1100}
        height={368}
      />

      <div className="pt-8">
        <CaseSection title="Overview">
          <p>
            One Turborepo monorepo ships a web app, an Electron desktop app, an Expo field app, a Go backend, and an AI
            agent runtime, all on Supabase Postgres (RLS, pgvector, Realtime, Vault, Edge Functions). GitHub Actions
            deploys only the services whose paths changed.
          </p>
          <Specimen caption="Nginx edge, Docker, Dokploy">
            <ul className="grid gap-2 font-mono text-[0.8125rem] leading-snug">
              {topology.map(([route, target, detail]) => (
                <li key={route} className="grid gap-x-4 sm:grid-cols-[8.5rem_6.5rem_minmax(0,1fr)]">
                  <span className="text-ink">{route}</span>
                  <span>{target}</span>
                  <span className="text-mute">{detail}</span>
                </li>
              ))}
            </ul>
          </Specimen>
        </CaseSection>

        <CaseSection title="Retrieval that makes decisions">
          <p>
            The RAG layer ranks every car on an auction runlist against what a dealer&apos;s lot actually needs. The
            score is IMX, the Inventory Match Index, and buyers use it on the auction floor.
          </p>
          <Points
            items={[
              "Semantic and keyword search work together, so conceptual queries (“work truck”) and exact ones (“F-150”) both land.",
              "Embeddings come from a chain of providers with a local fallback, so ranking degrades instead of failing.",
              "Retrieval supplies relevance; deterministic business rules align it with how a dealership operates.",
            ]}
          />
        </CaseSection>

        <CaseSection title="An assistant that cannot leave its tenant">
          <p>
            Operators ask questions in plain English and get answers from their own data. Letting a model write SQL
            against a multi-tenant database only works if it physically cannot see anyone else&apos;s rows.
          </p>
          <Points
            items={[
              "Prompts become a tenant-scoped, SELECT-only query DSL run through ai_execute_query, a hardened security-definer Postgres function.",
              "Writes are risk-classified. Destructive operations require a human approval token.",
              "Every query and write lands in telemetry tables, so any agent action can be audited.",
              "Context documents go through a draft and publish step before they can change agent behavior.",
            ]}
          />
        </CaseSection>

        <CaseSection title="VIN decoding without the network">
          <p>
            A paid third-party API became a self-contained Go service over a ~2GB NHTSA database. It decodes make,
            model, trim, and specs, and corrects mistyped VINs, with zero external calls per decode.
          </p>
        </CaseSection>

        <CaseSection title="Python to Go, with nothing broken">
          <p>
            A core import that populated thousands of rows took up to two minutes. Fixing the FastAPI path got it to
            5–25 seconds. Rewriting the services in Go with Gin, plus caching and data-model changes, cut database load
            by more than 80% and brought responses under a second, with zero breaking changes for clients.{" "}
            <Link href="/writing/new-challenges-new-languages">Why I learned Go</Link>.
          </p>
        </CaseSection>

        <CaseSection title="Other decisions">
          <Defs items={decisions} />
        </CaseSection>

        <CaseSection title="Scale">
          <p>
            68 frontend routes, about 217 tRPC procedures across 35 routers, 66 Postgres tables and migrations, 112 Go
            source files, and 276 mobile source files.
          </p>
        </CaseSection>
      </div>

      <CaseNext href="/work/lociros" title="Lociros" slug="lociros" />
    </article>
  );
}
