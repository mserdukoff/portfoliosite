import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name}'s personal site handles visitor data.`,
};

export default function PrivacyPage() {
  return (
    <article>
      <PageHeader kicker="Effective October 22, 2026" title="Privacy" />
      <div className="wrap pt-12 sm:pt-16">
        <div className="max-w-[46rem] border-t border-ink"><div className="prose-ink [&>*+*]:!mt-0 [&>section]:py-6 [&>section+section]:border-t [&>section+section]:border-rule [&_h2]:!mt-0 [&_h2]:mb-1.5 [&_h2]:text-[1.875rem] [&_p]:text-[1.125rem] [&_p]:leading-[1.6]">
        <section>
          <h2>Short version</h2>
          <p>
            This is a personal portfolio. It has no accounts, no forms, no
            cookies, and no analytics or advertising scripts. I do not collect,
            sell, or share personal information through it.
          </p>
        </section>

        <section>
          <h2>
            Hosting and server logs
          </h2>
          <p>
            Like any website, the hosting provider that serves these pages may
            record standard request logs, such as IP address, browser user
            agent, requested URL, and time. Those logs are used for security and
            reliability and are governed by the provider&apos;s own policy.
          </p>
        </section>

        <section>
          <h2>
            Third-party requests
          </h2>
          <p>
            The GitHub activity graph on the Projects page is built on the server
            from public contribution counts, so your browser never contacts a
            third party to draw it. Fonts are bundled with the site and do not call out to
            Google. Links to GitHub, LinkedIn, X, Wheelbase, and Grammario take
            you to sites with their own privacy policies.
          </p>
        </section>

        <section>
          <h2>Email</h2>
          <p>
            If you email me, I keep the message and your address only to reply
            and continue the conversation. I will not add you to a mailing
            list.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions or deletion requests go to{" "}
            <a
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            . If this policy changes, the effective date above will change
            with it.
          </p>
        </section>
      </div></div></div>
    </article>
  );
}
