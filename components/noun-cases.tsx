"use client";

import { useEffect, useRef, useState } from "react";
import { nounCases } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Exhibit: one Russian noun, six cases. The ending flips and gets a hand-drawn red ring.
 * Auto-advances while on screen; any click on a case stops the autoplay.
 */
export function NounCases({ className }: { className?: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ringKey, setRingKey] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setI((n) => (n + 1) % nounCases.length);
      setRingKey((k) => k + 1);
    }, 2600);
    return () => clearInterval(id);
  }, [auto, visible]);

  const c = nounCases[i];

  return (
    <div ref={root} className={cn("plate dots-full on-teal px-5 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-8", className)}>
      <div className="mono flex justify-between gap-4 opacity-80">
        <span>Exhibit: one Russian noun</span>
        <span lang="ru">книга = “book”</span>
      </div>

      <div className="relative">
        <p
          lang="ru"
          aria-hidden
          className="mt-6 whitespace-nowrap text-center font-display text-[clamp(5rem,13vw,10.5rem)] leading-none"
        >
          <span className="opacity-55">книг</span>
          {/* Fixed-width slot so the stem doesn't shift; the ring wraps only the ending's glyphs. */}
          <span className="inline-block min-w-[1.3em] text-left italic">
            <span className="relative inline-block pr-[0.08em]">
              <span key={`${i}-end`} className="inline-block" style={{ animation: "fade-up .4s var(--ease-print) both" }}>
                {c.end}
              </span>
              <svg
                key={ringKey}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                // Sized in em (an svg won't stretch between top/bottom) so the oval fits а and ой alike, breve included.
                className={cn(
                  "draw pointer-events-none absolute -left-[0.2em] w-[calc(100%+0.36em)] overflow-visible",
                  // й carries a breve above the x-height, so its oval starts higher.
                  /й/.test(c.end) ? "top-[0.02em] h-[1.02em]" : "top-[0.2em] h-[0.84em]",
                  visible && "go",
                )}
              >
                <path pathLength={1} strokeWidth={3.5} d="M10 54 C 6 18, 88 8, 94 46 C 98 84, 22 96, 10 62 C 6 50, 20 30, 40 24" />
              </svg>
            </span>
          </span>
        </p>
        <p className="hand absolute left-[3%] top-[34%] hidden -rotate-6 text-[1.875rem] lg:block" aria-hidden>
          same word,
          <br />
          six jobs ↓
        </p>
      </div>

      <div className="mt-2 text-center" aria-live="polite">
        <p className="mono opacity-80">{c.name}</p>
        <p className="mt-1.5 text-[clamp(1.25rem,2.4vw,1.625rem)] leading-snug">
          <span lang="ru">{c.ru}</span> <span className="opacity-75">{c.en}</span>
        </p>
      </div>

      <div className="mono mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a case">
        {nounCases.map((n, j) => (
          <button
            key={n.name}
            type="button"
            aria-pressed={j === i}
            onClick={() => {
              setAuto(false);
              setI(j);
              setRingKey((k) => k + 1);
            }}
            className={cn(
              "min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 transition-colors",
              j === i ? "border-cream bg-cream text-teal" : "border-cream/45 hover:border-cream",
            )}
          >
            {n.name}
          </button>
        ))}
      </div>
    </div>
  );
}
