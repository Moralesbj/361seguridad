"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "./gsap";

/**
 * Entrada única al aparecer en pantalla. El HTML llega visible: si no hay
 * JavaScript o se pide menos movimiento, el contenido simplemente está ahí.
 * `lines` entra por debajo de una máscara; `image` descorre un telón.
 */
export function Reveal({ children, className, kind = "block", stagger, delay = 0 }: { children: ReactNode; className?: string; kind?: "block" | "lines" | "image"; stagger?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const el = ref.current!;
      const scrollTrigger = { trigger: el, start: "top 86%", once: true };
      if (kind === "image") {
        gsap.from(el, { clipPath: "inset(100% 0% 0% 0% round 1.5rem)", duration: 1.3, ease: "power4.inOut", delay, scrollTrigger, clearProps: "clipPath" });
        return;
      }
      if (kind === "lines") {
        gsap.from(el.children, { yPercent: 60, opacity: 0, clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "power4.out", stagger: 0.12, delay, scrollTrigger, clearProps: "all" });
        return;
      }
      gsap.from(stagger ? el.querySelectorAll(stagger) : el, { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay, scrollTrigger, clearProps: "transform,opacity" });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

/** Paralaje vertical ligado al scroll. El padre recorta el sobrante. */
export function Parallax({ children, className, amount = 7 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(ref.current!.firstElementChild, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: ref });
  return (
    <div ref={ref} className={className}>
      <div className="relative size-full" style={{ scale: 1 + (amount * 2.2) / 100 }}>{children}</div>
    </div>
  );
}

/** Las palabras se encienden a medida que se avanza en la lectura. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from(ref.current!.querySelectorAll("span"), { opacity: 0.18, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 48%", scrub: 0.5 } });
    });
  }, { scope: ref });
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}
