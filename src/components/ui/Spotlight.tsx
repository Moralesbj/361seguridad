"use client";

import type { ComponentProps, PointerEvent } from "react";

/** De -0.5 a 0.5. El tope evita que la foto de una tarjeta lejana al puntero se salga de su marco. */
const shift = (ratio: number) => (Math.min(1, Math.max(0, ratio)) - 0.5).toFixed(3);

/**
 * Luz que sigue al puntero sobre un grupo de tarjetas, al estilo de Magic Card.
 * Solo escribe dos variables CSS por tarjeta; el brillo se dibuja en `.glow`.
 */
export function Spotlight({ as: Tag = "ul", ...props }: ComponentProps<"ul"> & { as?: "ul" | "div" | "dl" }) {
  function track(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    for (const card of e.currentTarget.querySelectorAll<HTMLElement>(".glow")) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
      card.style.setProperty("--px", shift((e.clientX - r.left) / r.width));
      card.style.setProperty("--py", shift((e.clientY - r.top) / r.height));
    }
  }
  const Any = Tag as "ul";
  return <Any onPointerMove={track} {...props} />;
}
