"use client";

import { ArrowUpRight, Check, Copy, CornerDownLeft, Moon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { applyTheme, currentTheme } from "@/components/theme-toggle";
import { journal, nav, projects, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const PALETTE_EVENT = "palette:open";

type Item = {
  id: string;
  group: "Pages" | "Projects" | "Writing" | "Actions";
  label: string;
  hint?: string;
  run: (ctx: { router: ReturnType<typeof useRouter>; close: () => void; flash: (m: string) => void }) => void;
  external?: boolean;
  keywords?: string;
};

function buildItems(): Item[] {
  const go = (href: string) => ({ router, close }: Parameters<Item["run"]>[0]) => {
    close();
    router.push(href);
  };
  const open = (href: string) => ({ close }: Parameters<Item["run"]>[0]) => {
    close();
    window.open(href, "_blank", "noopener,noreferrer");
  };
  const copy = (text: string, msg: string) => ({ flash }: Parameters<Item["run"]>[0]) => {
    navigator.clipboard?.writeText(text).then(
      () => flash(msg),
      () => flash("Copy failed"),
    );
  };

  return [
    { id: "home", group: "Pages", label: "Home", hint: "/", run: go("/") },
    ...nav.map((n) => ({ id: `nav-${n.id}`, group: "Pages" as const, label: n.label, hint: n.href, run: go(n.href) })),
    ...projects.map((p) => ({
      id: `project-${p.slug}`,
      group: "Projects" as const,
      label: p.title,
      hint: p.period,
      keywords: p.stack.join(" "),
      run: go(p.caseStudy ?? `/work#${p.slug}`),
    })),
    ...journal.map((j) => ({
      id: `journal-${j.slug}`,
      group: "Writing" as const,
      label: j.title,
      hint: j.date,
      run: go(`/writing/${j.slug}`),
    })),
    { id: "copy-email", group: "Actions", label: "Copy email address", hint: site.email, keywords: "mail contact", run: copy(site.email, "Email copied") },
    { id: "github", group: "Actions", label: "GitHub", hint: "mserdukoff", external: true, run: open(site.github) },
    { id: "linkedin", group: "Actions", label: "LinkedIn", hint: "matt-serdukoff", external: true, run: open(site.linkedin) },
    { id: "x", group: "Actions", label: "X", hint: site.xHandle, external: true, run: open(site.x) },
    {
      id: "theme",
      group: "Actions",
      label: "Toggle light / dark theme",
      keywords: "dark mode",
      run: ({ flash }) => {
        const next = currentTheme() === "dark" ? "light" : "dark";
        applyTheme(next);
        flash(`${next[0].toUpperCase()}${next.slice(1)} theme`);
      },
    },
  ];
}

function score(item: Item, terms: string[]) {
  const hay = `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase();
  let s = 0;
  for (const t of terms) {
    const i = hay.indexOf(t);
    if (i < 0) return -1;
    s += i === 0 ? 3 : hay.includes(` ${t}`) ? 2 : 1;
  }
  return s;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<number>(0);
  const items = useMemo(() => buildItems(), []);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setOpen(true);
  }, []);

  const flash = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1600);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, select, [contenteditable=true]");
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((o) => {
          if (o) return false;
          returnFocus.current = document.activeElement as HTMLElement | null;
          setQuery("");
          setActive(0);
          return true;
        });
      } else if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, show);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items
      .map((item) => ({ item, s: score(item, terms) }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.item);
  }, [items, query]);

  const safeActive = Math.min(active, Math.max(0, results.length - 1));

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${safeActive}"]`)?.scrollIntoView({ block: "nearest" });
  }, [safeActive]);

  if (!open) return null;

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((safeActive + 1) % Math.max(1, results.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((safeActive - 1 + results.length) % Math.max(1, results.length));
    } else if (event.key === "Enter") {
      event.preventDefault();
      results[safeActive]?.run({ router, close, flash });
    } else if (event.key === "Tab") {
      event.preventDefault(); // focus stays in the single input
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden
        className="fade-in absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick jump"
        className="fade-in surface relative w-full max-w-xl overflow-hidden shadow-[var(--shadow-lift),0_30px_80px_-20px_rgb(0_0_0/0.35)]"
      >
        <div className="flex items-center gap-3 border-b border-rule px-4">
          <Search className="size-4 shrink-0 text-mute" strokeWidth={1.5} aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[safeActive] ? `palette-${results[safeActive].id}` : undefined}
            aria-label="Search pages, projects and actions"
            placeholder="Jump to a page, project or entry"
            autoComplete="off"
            spellCheck={false}
            className="h-12 w-full bg-transparent text-base text-ink outline-none placeholder:text-mute"
          />
          <kbd className="key">esc</kbd>
        </div>

        <ul
          ref={listRef}
          id="palette-list"
          role="listbox"
          aria-label="Results"
          className="max-h-[min(24rem,55vh)] overflow-y-auto py-1.5"
        >
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center text-mute">Nothing matches “{query}”.</li>
          ) : null}
          {results.map((item, i) => {
            const header = i === 0 || results[i - 1].group !== item.group;
            return (
              <li key={item.id} role="presentation">
                {header ? <p className="label px-4 pb-1 pt-2.5" aria-hidden>{item.group}</p> : null}
                <div
                  id={`palette-${item.id}`}
                  role="option"
                  aria-selected={i === safeActive}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => item.run({ router, close, flash })}
                  className={cn(
                    "mx-2 flex cursor-pointer items-center justify-between gap-4 rounded-lg px-2.5 py-1.5 text-ink",
                    i === safeActive && "bg-paper-3/80 shadow-[var(--shadow-hi)]",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span aria-hidden className={cn("seal-dot", i !== safeActive && "invisible")} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[0.6875rem] text-mute">
                    {item.hint ? <span className="hidden max-w-[12rem] truncate sm:inline">{item.hint}</span> : null}
                    {item.external ? <ArrowUpRight className="size-3.5" aria-hidden /> : null}
                    {item.id === "copy-email" ? <Copy className="size-3.5" aria-hidden /> : null}
                    {item.id === "theme" ? <Moon className="size-3.5" aria-hidden /> : null}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-rule px-4 py-2 font-mono text-[0.6875rem] text-mute">
          <span className="inline-flex items-center gap-1.5" aria-live="polite">
            {toast ? (
              <>
                <Check className="size-3.5" aria-hidden /> {toast}
              </>
            ) : (
              "↑↓ to move"
            )}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="size-3.5" aria-hidden /> to open
          </span>
        </div>
      </div>
    </div>
  );
}
