import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

export default function NotFound() {
  return (
    <section className="plate dots on-teal">
      <div className="wrap pb-20 pt-16 sm:pb-28 sm:pt-24">
        <p className="mono opacity-80">404 · Not found</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(3.5rem,9vw,7rem)] text-cream">
          This page is <i>not here.</i>
        </h1>
        <p className="mt-6 max-w-[32rem] text-[1.375rem] leading-snug">
          The path may have moved in the redesign, or never existed. The rest of the site is where you left it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="/" className="border-cream bg-cream text-teal">
            Home
          </Button>
          <Button href="/work" variant="ghost" className="border-cream/60 text-cream">
            Work →
          </Button>
          <span className="mono ml-1 flex items-center gap-1.5 opacity-80">
            or press <Kbd>⌘K</Kbd>
          </span>
        </div>
      </div>
    </section>
  );
}
