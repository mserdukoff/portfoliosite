"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/* ------------------------------------------------------------------
   A grey drawing of a classical colonnade is rasterised offscreen,
   then redrawn as a teal halftone on cream. The dots sweep in from
   the left once, then the canvas sits still.
   ------------------------------------------------------------------ */

const STEP = 9;
const CREAM = "#f7e4a9";
const TEAL = "#0f3e4c";

function colonnadeSvg() {
  const cols = [60, 220, 380, 540]
    .map((x) => {
      const flutes = [22, 36, 50, 64, 78]
        .map((d) => `<line x1="${x + d}" y1="214" x2="${x + d}" y2="714" stroke="#555" stroke-width="2" opacity=".5"/>`)
        .join("");
      return `<g>
        <rect x="${x - 14}" y="168" width="128" height="26" fill="#efefef"/>
        <path d="M${x - 26} 194 q 12 -14 26 0 q 0 18 -16 18 M${x + 114} 194 q 14 -14 26 0 q 4 18 -14 18" fill="#cfcfcf" stroke="#555" stroke-width="2"/>
        <rect x="${x - 4}" y="194" width="108" height="20" fill="#bdbdbd"/>
        <rect x="${x + 8}" y="214" width="84" height="500" fill="url(#shaft)"/>${flutes}
        <rect x="${x - 6}" y="714" width="112" height="14" fill="#d6d6d6"/>
        <rect x="${x - 14}" y="728" width="128" height="14" fill="#a5a5a5"/>
      </g>`;
    })
    .join("");
  const triglyphs = Array.from({ length: 12 }, (_, i) => `<rect x="${20 + i * 60}" y="78" width="16" height="34"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">
    <defs>
      <linearGradient id="shaft" x1="0" x2="1"><stop offset="0" stop-color="#5a5a5a"/><stop offset=".35" stop-color="#f2f2f2"/><stop offset=".7" stop-color="#c8c8c8"/><stop offset="1" stop-color="#4a4a4a"/></linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ededed"/><stop offset="1" stop-color="#8a8a8a"/></linearGradient>
    </defs>
    <rect x="-10" y="60" width="760" height="70" fill="url(#stone)"/>
    <rect x="-10" y="130" width="740" height="22" fill="#9a9a9a"/>
    <rect x="-10" y="152" width="720" height="16" fill="#e5e5e5"/>
    <g fill="#6c6c6c">${triglyphs}</g>
    <rect x="-10" y="168" width="700" height="580" fill="#2b2b2b"/>
    ${cols}
    <rect x="-10" y="740" width="740" height="40" fill="url(#stone)"/>
    <rect x="-10" y="780" width="760" height="130" fill="#d0d0d0"/>
    <g stroke="#7a7a7a" stroke-width="2"><line x1="120" y1="780" x2="120" y2="900"/><line x1="300" y1="780" x2="300" y2="900"/><line x1="480" y1="780" x2="480" y2="900"/><line x1="660" y1="780" x2="660" y2="900"/></g>
  </svg>`;
}

function useHalftone(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const img = new Image();
    let lum: Float32Array | null = null;
    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let t0 = 0;

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      const g = o.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#0a0a0a");
      g.addColorStop(0.55, "#2e2e2e");
      g.addColorStop(0.85, "#8a8a8a");
      g.addColorStop(1, "#e8e8e8");
      o.fillStyle = g;
      o.fillRect(0, 0, W, H);
      o.fillStyle = "#6e6e6e";
      o.beginPath();
      o.moveTo(W * 0.45, H);
      o.bezierCurveTo(W * 0.6, H * 0.8, W * 0.7, H * 0.84, W * 0.8, H * 0.86);
      o.bezierCurveTo(W * 0.88, H * 0.83, W * 0.95, H * 0.87, W, H * 0.86);
      o.lineTo(W, H);
      o.fill();
      const sh = H * 1.02;
      const sx = W < 900 ? -sh * 0.32 : 0;
      o.drawImage(img, sx, H - sh, sh, sh);
      o.filter = "blur(2px)";
      o.drawImage(off, 0, 0);
      const d = o.getImageData(0, 0, W, H).data;
      cols = Math.ceil(W / STEP) + 1;
      rows = Math.ceil(H / STEP) + 1;
      lum = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = Math.min(W - 1, c * STEP);
          const y = Math.min(H - 1, r * STEP);
          lum[r * cols + c] = d[(y * W + x) * 4] / 255;
        }
    };

    const frame = (t: number) => {
      if (!lum) return;
      const k = still ? 1 : Math.min(1, (t - t0) / 1600);
      const ease = 1 - Math.pow(1 - k, 3);
      ctx.fillStyle = CREAM;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = TEAL;
      for (let r = 0; r < rows; r++) {
        const shift = (r % 2) * (STEP / 2);
        for (let c = 0; c < cols; c++) {
          const x = c * STEP + shift;
          const y = r * STEP;
          const reveal = Math.max(0, Math.min(1, ease * 1.6 - (x / W) * 0.6));
          const rad = (1 - lum[r * cols + c]) * STEP * 0.66 * reveal;
          if (rad < 0.35) continue;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, 6.283);
          ctx.fill();
        }
      }
      if (k < 1) raf = requestAnimationFrame(frame);
    };

    img.onload = () => {
      build();
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(colonnadeSvg())}`;

    let lastW = 0;
    const onResize = () => {
      // Mobile URL bars change height on scroll; only rebuild on width changes.
      if (cv.clientWidth === lastW) return;
      lastW = cv.clientWidth;
      cancelAnimationFrame(raf);
      build();
      frame(t0 + 5000);
    };
    lastW = cv.clientWidth;
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [canvasRef]);
}

const POOL = "абвгдежзиклмнопрстуфхцчшщыэюяABCDEFGHIKLMNOPRSTUVWXYZ";

/** Cyrillic resolves into Latin, letter by letter. The leading М stays Old Slavonic. */
function useResolve(cyr: string, lat: string, delay: number) {
  const [text, setText] = useState<{ chars: string; settled: number }>({ chars: cyr, settled: 0 });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot sync to the final state
      setText({ chars: lat, settled: lat.length });
      return;
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const dur = 1100;
      const tick = (t: number) => {
        const k = Math.max(0, Math.min(1, (t - start) / dur));
        const settled = Math.floor(k * lat.length);
        const chars = [...lat].map((c, i) => (i < settled ? c : POOL[Math.floor(Math.random() * POOL.length)])).join("");
        setText({ chars, settled });
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [cyr, lat, delay]);
  return text;
}

function Resolving({ cyr, lat, delay }: { cyr: string; lat: string; delay: number }) {
  const { chars, settled } = useResolve(cyr, lat, delay);
  return (
    <span aria-hidden>
      {[...chars].map((c, i) => (
        <span key={i} className={i < settled ? undefined : "italic opacity-80"}>
          {c}
        </span>
      ))}
    </span>
  );
}

export function HomeHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useHalftone(canvas);

  return (
    <section className="relative isolate -mt-[var(--bar-h)] h-[100svh] min-h-[640px] overflow-hidden bg-cream" aria-labelledby="hero-name">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />

      <h1
        id="hero-name"
        aria-label={`${site.name} (${site.cyrillicName})`}
        className="absolute bottom-[calc(env(safe-area-inset-bottom)+8.5rem)] left-5 z-10 bg-teal px-4 pb-3 pt-2 font-display shadow-[6px_6px_0_var(--red)] min-[900px]:bg-transparent min-[900px]:p-0 min-[900px]:shadow-none text-[clamp(3.5rem,11.5vw,11.875rem)] font-normal leading-[0.86] tracking-[-0.03em] text-cream [text-shadow:0_4px_40px_rgb(8_40_50/0.6)] min-[900px]:bottom-auto min-[900px]:left-auto min-[900px]:right-[5vw] min-[900px]:top-1/2 min-[900px]:-translate-y-1/2"
      >
        <span className="block whitespace-nowrap">
          <span
            aria-hidden
            lang="cu"
            className="relative inline-block pr-[0.06em] text-[0.92em] text-red"
            style={{ animation: "line-wipe .9s var(--ease-print) .2s both" }}
          >
            М
          </span>
          <Resolving cyr="атвей" lat="att" delay={1300} />
        </span>
        <span className="block whitespace-nowrap pl-[0.5em]">
          <Resolving cyr="Сердюков" lat="Serdukoff" delay={1480} />
        </span>
      </h1>

      <div
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-5 pb-6 text-cream sm:px-[clamp(1.25rem,4vw,2.5rem)] sm:pb-8"
        style={{ animation: "fade-up .7s ease 1.9s both" }}
      >
        <p className="mono max-w-[30rem] bg-teal px-3 py-2 leading-relaxed">
          AI &amp; software engineer · Boston
          <br />
          LLM systems at Hime · NLP tools for learners
        </p>
        <a href="#about" className="mono hidden items-center gap-2 bg-teal px-3 py-2 sm:inline-flex">
          Scroll <span aria-hidden>↓</span>
        </a>
      </div>
    </section>
  );
}
