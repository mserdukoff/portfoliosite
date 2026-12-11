import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms of use for ${site.name}'s personal site.`,
};

export default function TermsPage() {
  return (
    <article>
      <PageHeader kicker="Effective September 25, 2026" title="Terms of use" />
      <div className="wrap pt-12 sm:pt-16">
        <div className="max-w-[46rem] border-t border-ink"><div className="prose-ink [&>*+*]:!mt-0 [&>section]:py-6 [&>section+section]:border-t [&>section+section]:border-rule [&_h2]:!mt-0 [&_h2]:mb-1.5 [&_h2]:text-[1.875rem] [&_p]:text-[1.125rem] [&_p]:leading-[1.6]">
        <section>
          <h2>This site</h2>
          <p>
            This is the personal site of {site.name}. By using it you agree to
            these terms. They cover this site only. Wheelbase and Grammario are
            separate products with their own terms of service.
          </p>
        </section>

        <section>
          <h2>Content</h2>
          <p>
            Writing, images, and design on this site are © {site.name} unless
            noted otherwise. You are welcome to quote or link to anything here
            with attribution. Please do not republish full journal entries or
            the portrait without asking first.
          </p>
        </section>

        <section>
          <h2>No warranty</h2>
          <p>
            Journal entries describe my own projects and opinions at the time
            they were written. They are provided as-is, without any warranty,
            and are not professional advice. I am not liable for decisions made
            based on them.
          </p>
        </section>

        <section>
          <h2>
            External links
          </h2>
          <p>
            Links to other sites are provided for convenience. I do not control
            those sites and am not responsible for their content or practices.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            I may update these terms. The effective date above shows the
            current version. Questions go to{" "}
            <a
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div></div></div>
    </article>
  );
}
