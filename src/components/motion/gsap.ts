"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reparto de tareas: GSAP mueve lo que depende del scroll o del puntero;
 * Framer Motion, los cambios de estado de los componentes. Nunca ambos sobre
 * el mismo elemento.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Condiciones para gsap.matchMedia(). Con movimiento reducido no se anima nada. */
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";
/** Escritorio con ratón: paralaje por puntero y luz que sigue el cursor. */
export const POINTER = "(min-width: 64rem) and (hover: hover) and (prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
