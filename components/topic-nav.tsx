"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky row of plain jump links. The section in view is shown in ink. */
export function TopicNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -55% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-[var(--bar-h)] z-20 mt-8 border-b border-ink/20 bg-paper/92 backdrop-blur-md">
      <nav aria-label="Topics" className="wrap no-scrollbar mono flex gap-x-6 overflow-x-auto whitespace-nowrap">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className={cn(
              "border-b-2 py-3 outline-none transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-seal",
              active === item.id ? "border-red text-ink" : "border-transparent text-mute",
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
