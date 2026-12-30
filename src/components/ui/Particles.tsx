"use client";

import { useEffect, useRef } from "react";

/** Puntos que se conectan entre sí y con el puntero. Se detiene fuera de pantalla. */
export function Particles({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = matchMedia("(max-width: 63.99rem)").matches;
    const dots = Array.from({ length: small ? 22 : 64 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12 }));
    const mouse = { x: -999, y: -999 };
    let [w, h, frame, previous] = [0, 0, 0, 0];

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    const line = (ax: number, ay: number, bx: number, by: number, reach: number, strength: number) => {
      const d = Math.hypot(ax - bx, ay - by);
      if (d > reach) return;
      ctx.strokeStyle = `rgba(98,177,217,${((1 - d / reach) * strength).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const draw = (now: number) => {
      const dt = Math.min(now - previous, 50) / 16;
      previous = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(168,212,235,.8)";
      dots.forEach((d, i) => {
        d.x = (d.x + (d.vx * dt) / w + 1) % 1;
        d.y = (d.y + (d.vy * dt) / h + 1) % 1;
        const [x, y] = [d.x * w, d.y * h];
        ctx.fillRect(x - 1, y - 1, 2, 2);
        line(x, y, mouse.x, mouse.y, 190, 0.6);
        for (let j = i + 1; j < dots.length; j++) line(x, y, dots[j].x * w, dots[j].y * h, 130, 0.22);
      });
      frame = requestAnimationFrame(draw);
    };
    const view = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(draw);
    });
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    resize.observe(canvas);
    view.observe(canvas);
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); view.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
