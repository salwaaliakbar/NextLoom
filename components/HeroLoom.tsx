"use client";

import { useEffect, useRef } from "react";

type Warp = { x: number; dx: Float32Array; vx: Float32Array };

const POINT_GAP = 14;

/**
 * The hero background is an actual loom: vertical warp threads that part around the pointer,
 * and weft threads that weave over and under them. Pauses off-screen and in hidden tabs;
 * draws one still frame for reduced motion.
 */
export default function HeroLoom() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;
    let warps: Warp[] = [];
    let rows = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let colors = { thread: "#ede8df", accent: "#e8492a" };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = {
        thread: cs.getPropertyValue("--text").trim() || colors.thread,
        accent: cs.getPropertyValue("--accent").trim() || colors.accent,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 760 ? 26 : 22;
      const count = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / POINT_GAP) + 1;
      warps = Array.from({ length: count }, (_, i) => ({
        x: i * gap,
        dx: new Float32Array(rows),
        vx: new Float32Array(rows),
      }));
    };

    const weftY = (k: number, x: number) => {
      const base = h * [0.34, 0.58, 0.8][k];
      let y = base + Math.sin(x * 0.0035 + t * 0.5 + k * 2.1) * (18 + k * 6);
      if (k === 0 && pointer.active) {
        const g = Math.exp(-((x - pointer.x) ** 2) / (2 * 140 ** 2));
        y += (pointer.y - y) * g * 0.45;
      }
      return y;
    };

    const drawWeft = (k: number, from = 0, to = w) => {
      ctx.beginPath();
      for (let x = from; x <= to; x += 6) {
        const y = weftY(k, x);
        if (x === from) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const frame = () => {
      t += 1 / 60;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      // Wefts underneath
      for (let k = 2; k >= 0; k--) {
        ctx.strokeStyle = k === 0 ? colors.accent : colors.thread;
        ctx.globalAlpha = k === 0 ? 0.9 : 0.12;
        ctx.lineWidth = k === 0 ? 1.6 : 1;
        drawWeft(k);
      }

      // Warp threads, displaced by the pointer and springing back
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.thread;
      const R = 150;
      for (const wp of warps) {
        ctx.beginPath();
        for (let j = 0; j < rows; j++) {
          const y = j * POINT_GAP;
          if (pointer.active) {
            const dx = wp.x + wp.dx[j] - pointer.x;
            const d = Math.hypot(dx, y - pointer.y);
            if (d < R) wp.vx[j] += (1 - d / R) ** 2 * 2.4 * Math.sign(dx || 1);
          }
          wp.vx[j] += -wp.dx[j] * 0.045;
          wp.vx[j] *= 0.86;
          wp.dx[j] += wp.vx[j];
          const x = wp.x + wp.dx[j];
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        // Threads fade in toward the right so the headline stays clean
        ctx.globalAlpha = 0.03 + Math.min(1, Math.max(0, (wp.x / w - 0.2) / 0.8)) * 0.13;
        ctx.stroke();
      }

      // The accent weft passes back OVER every other warp: the weave
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = 0.95;
      ctx.lineWidth = 1.6;
      warps.forEach((wp, i) => {
        if (i % 2 === 0) drawWeft(0, wp.x - 6, wp.x + 6);
      });
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      frame();
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop);
    };

    readColors();
    resize();
    frame();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      frame();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      readColors();
      frame();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = pointer.y > 0 && pointer.y < r.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y < h * 1.2) canvas.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    };
    const onVis = () => {
      if (!document.hidden) start();
    };

    if (fine && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    if (!reduce) window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
