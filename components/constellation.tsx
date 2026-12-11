import { constellation } from "@/lib/site";

/**
 * Languages I read, write, or parse, wired to a hub. Pure SVG + CSS, scales with its box.
 * Coordinates are fractions of the panel; strokes keep their width when stretched.
 */
export function Constellation() {
  return (
    <figure className="plate dots-full on-teal relative mt-10 h-[34rem] rounded-[4px] sm:h-[32.5rem]" aria-label="Languages: Russian and Japanese (reading, building readers), and Turkish, Spanish, Italian and German (parsed by my tools).">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
        {constellation.map((l, i) => {
          const mx = (l.x * 100 + 50) / 2 + (i % 2 ? 4 : -4);
          const my = (l.y * 100 + 50) / 2 - 4;
          return (
            <path
              key={l.name}
              d={`M${l.x * 100} ${l.y * 100} Q ${mx} ${my} 50 50`}
              fill="none"
              stroke="var(--cream)"
              strokeWidth={1.3}
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              opacity={0.75}
            />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-center text-teal sm:size-48">
        <div>
          <b className="block font-display text-[2.125rem] font-normal leading-none">me</b>
          <span className="mono text-[0.75rem]">+ two apps</span>
        </div>
      </div>

      {constellation.map((l) => (
        <div
          key={l.name}
          className="reveal absolute -translate-x-1/2 -translate-y-1/2 text-center"
          // keep labels inside the panel on narrow screens
          style={{ left: `clamp(3.75rem, ${l.x * 100}%, calc(100% - 3.75rem))`, top: `${l.y * 100}%` }}
        >
          <b lang={l.lang} className="block whitespace-nowrap font-display text-[clamp(1.5rem,3.4vw,2.375rem)] font-normal leading-none">
            {l.name}
          </b>
          <span className="mono hidden text-[0.75rem] opacity-75 sm:inline">{l.note}</span>
        </div>
      ))}

    </figure>
  );
}
