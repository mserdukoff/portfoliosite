"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PALETTE_EVENT } from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const iconBtn =
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)]";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const firstLink = useRef<HTMLAnchorElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // On the homepage the bar floats over the teal hero until the hero is gone.
    const update = () => setPastHero(window.scrollY > (isHome ? window.innerHeight * 0.82 : 8));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenFor(null);
        menuButton.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = nav.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))?.id;
  const overHero = isHome && !pastHero && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 h-[var(--bar-h)] transition-[background-color,color,border-color] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent text-cream"
          : "border-b border-ink/15 bg-paper/92 text-ink backdrop-blur-md",
      )}
    >
      <div className="wrap flex h-full items-center gap-6">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          lang="cu"
          className={cn(
            "shrink-0 px-2.5 pb-1.5 pt-0.5 text-[2.125rem] leading-none transition-colors",
            overHero ? "bg-teal text-cream" : "text-ink",
          )}
        >
          М
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "mono relative py-2 transition-opacity",
                      isActive ? "opacity-100" : "opacity-75 hover:opacity-100",
                      isActive &&
                        "after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:bg-current",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center md:ml-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(PALETTE_EVENT))}
            className={cn(iconBtn, "hidden md:inline-flex")}
            aria-label="Open quick jump (Command K)"
            title="Quick jump (⌘K)"
          >
            <Search className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
          <ThemeToggle className={iconBtn} />
          <button
            ref={menuButton}
            type="button"
            className={cn(iconBtn, "md:hidden")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenFor(open ? null : pathname)}
          >
            {open ? <X className="size-5" strokeWidth={1.5} aria-hidden /> : <Menu className="size-5" strokeWidth={1.5} aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fade-in fixed inset-x-0 bottom-0 top-[var(--bar-h)] overflow-y-auto bg-teal text-cream md:hidden">
          <nav aria-label="Mobile" className="wrap py-8">
            <ul>
              {[{ id: "home", label: "Home", href: "/" }, ...nav].map((item, i) => {
                const isActive = item.id === "home" ? pathname === "/" : active === item.id;
                return (
                  <li key={item.id} className="border-b border-cream/25">
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={() => setOpenFor(null)}
                      aria-current={isActive ? "page" : undefined}
                      className="flex items-baseline py-4 font-display text-[2.5rem] leading-none"
                    >
                      <span className={cn(isActive && "italic")}>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setOpenFor(null);
                window.dispatchEvent(new Event(PALETTE_EVENT));
              }}
              className="mono mt-8 inline-flex items-center gap-2 rounded-full border border-cream/50 px-4 py-2.5"
            >
              <Search className="size-3.5" aria-hidden /> Quick jump
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
