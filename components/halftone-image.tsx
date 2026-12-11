"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Redraws an image as a teal-on-cream halftone (transparent pixels read as paper).
 * The dots wipe up from the bottom the first time the image scrolls into view.
 */
export function HalftoneImage({
  src,
  alt,
  step = 7,
  className,
}: {
  src: string;
  alt: string;
  /** Dot pitch in CSS px. */
  step?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    let lum: Float32Array | null = null;
    let cols = 0;
    let rows = 0;
    let W = 0;
    let H = 0;
    let raf = 0;
    let shown = false;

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
      o.fillStyle = "#fff";
      o.fillRect(0, 0, W, H);
      // cover-fit, anchored to the top
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const iw = img.naturalWidth * s;
      o.filter = "grayscale(1) contrast(1.25)";
      o.drawImage(img, (W - iw) / 2, 0, iw, img.naturalHeight * s);
      const d = o.getImageData(0, 0, W, H).data;
      cols = Math.ceil(W / step) + 1;
      rows = Math.ceil(H / step) + 1;
      lum = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = Math.min(W - 1, c * step);
          const y = Math.min(H - 1, r * step);
          lum[r * cols + c] = d[(y * W + x) * 4] / 255;
        }
    };

    const draw = (k: number) => {
      if (!lum) return;
      ctx.fillStyle = "#f7e4a9";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#0f3e4c";
      for (let r = 0; r < rows; r++) {
        const y = r * step;
        const reveal = Math.max(0, Math.min(1, k * 1.5 - (1 - y / H) * 0.5));
        const shift = (r % 2) * (step / 2);
        for (let c = 0; c < cols; c++) {
          const rad = (1 - lum[r * cols + c]) * step * 0.62 * reveal;
          if (rad < 0.3) continue;
          ctx.beginPath();
          ctx.arc(c * step + shift, y, rad, 0, 6.283);
          ctx.fill();
        }
      }
    };

    const play = () => {
      if (still) return draw(1);
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        draw(1 - Math.pow(1 - k, 3));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && lum && !shown) {
          shown = true;
          play();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    img.onload = () => {
      build();
      draw(0);
      io.observe(cv);
    };
    img.src = src;

    const onResize = () => {
      build();
      draw(shown ? 1 : 0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [src, step]);

  return <canvas ref={ref} role="img" aria-label={alt} className={cn("block size-full bg-cream", className)} />;
}
