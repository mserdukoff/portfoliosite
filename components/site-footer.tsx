import Link from "next/link";
import { Kicker } from "@/components/kicker";
import { CopyEmailButton } from "@/components/contact-actions";
import { nav, site } from "@/lib/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "mserdukoff", href: site.github },
  { label: "LinkedIn", value: "Matt Serdukoff", href: site.linkedin },
  { label: "X", value: site.xHandle, href: site.x },
];

/** Every page ends here: the contact block. `#contact` in the nav points to it. */
export function SiteFooter() {
  return (
    <footer id="contact" className="plate on-teal mt-28 scroll-mt-0 sm:mt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(247_228_169/0.35)_0_1.3px,transparent_1.8px)] bg-[length:9px_9px] [mask:linear-gradient(to_top,#000,transparent_70%)]"
      />
      <div className="wrap pb-9 pt-20 sm:pt-24">
        <Kicker className="text-cream">
          Contact
        </Kicker>
        <h2 className="mt-4 max-w-none text-[clamp(2.75rem,6.4vw,5.5rem)]">
          Say hello, <i>in any language.</i>
        </h2>
        <p className="mt-5 max-w-[36rem] text-[1.25rem] leading-snug opacity-90">
          Open to AI and software engineering roles in the {site.scope.replace("or US-remote", "or remote in the US")}. Email is the fastest way to reach me.
        </p>

        <ul className="mt-12 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block border-t border-cream/70 pt-3 text-[1.5rem] leading-tight hover:italic focus-visible:italic"
              >
                <small className="mono mb-1 block text-[0.75rem] opacity-70">{c.label}</small>
                <span className="break-all sm:break-normal">{c.value}</span>{" "}
                <span aria-hidden className="nudge text-[1rem] opacity-60">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <CopyEmailButton size="sm" variant="ghost" className="text-cream hover:bg-cream/10" />
        </div>

        <div className="mono mt-20 flex flex-col gap-4 opacity-75 sm:flex-row sm:items-center sm:justify-between">
          <span>Boston or remote · US citizen</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {nav
              .filter((n) => n.id !== "contact")
              .map((n) => (
                <Link key={n.id} href={n.href} className="hover:underline">
                  {n.label}
                </Link>
              ))}
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </nav>
          <span>© {new Date().getFullYear()} MVS</span>
        </div>
      </div>
    </footer>
  );
}
