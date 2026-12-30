"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode, type RefObject } from "react";
import type { DomeState } from "./Dome";

const Dome = dynamic(() => import("./Dome"), { ssr: false });

/** Si WebGL falla, la portada sigue completa con la foto y el anillo. */
class Guard extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function capable() {
  if (!window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** Descarga Three.js solo en equipos de escritorio con WebGL, cuando la página ya cargó. */
export function DomeLoader({ state, active, onReady, onFail }: { state: RefObject<DomeState>; active: boolean; onReady: () => void; onFail: () => void }) {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const start = () => (capable() ? setLoad(true) : onFail());
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => window.removeEventListener("load", idle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return load ? <Guard onFail={onFail}><Dome state={state} active={active} onReady={onReady} /></Guard> : null;
}
