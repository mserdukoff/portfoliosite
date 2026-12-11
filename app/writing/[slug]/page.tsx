import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kicker } from "@/components/kicker";
import { formatDate, getJournal, journal } from "@/lib/site";

export function generateStaticParams() {
  return journal.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournal(slug);
  if (!post) return {};
  return { title: post.title, description: post.gist };
}

export default async function WritingEntryPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = getJournal(slug);
  if (!post) notFound();

  const index = journal.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? journal[index - 1] : null;
  const older = index < journal.length - 1 ? journal[index + 1] : null;

  return (
    <article className="wrap pt-12 sm:pt-16">
      <div className="mx-auto max-w-[46rem]">
        <Kicker>
          <Link href="/writing" className="hover:underline">
            Writing
          </Link>{" "}
          · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </Kicker>
        <h1 className="text-[clamp(2.75rem,6vw,4.75rem)]">{post.title}</h1>
        <p className="mt-5 text-[1.3125rem] italic leading-snug text-mute">{post.gist}</p>
        <div className="prose-ink mt-10 border-t border-ink pt-8 first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:text-red">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        <nav aria-label="More writing" className="mt-16 grid border-y border-ink sm:grid-cols-2">
          {older ? (
            <Link href={`/writing/${older.slug}`} className="fill-row block px-3 py-5">
              <span className="mono block text-mute">← Older</span>
              <span className="mt-1 block font-display text-[1.625rem] leading-tight">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/writing/${newer.slug}`} className="fill-row block border-t border-ink/30 px-3 py-5 sm:border-l sm:border-t-0 sm:text-right">
              <span className="mono block text-mute">Newer →</span>
              <span className="mt-1 block font-display text-[1.625rem] leading-tight">{newer.title}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
