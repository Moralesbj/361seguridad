"use client";

import { Layers, ShieldCheck, UserCheck } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { DESKTOP, gsap, MOTION, POINTER, useGSAP } from "@/components/motion/gsap";
import type { DomeState } from "@/components/three/Dome";
import { DomeLoader } from "@/components/three/DomeLoader";
import { ButtonLink } from "@/components/ui/Button";
import { Ring } from "@/components/ui/Ring";

const attributes = [
  { icon: ShieldCheck, text: "Protección y confianza" },
  { icon: UserCheck, text: "Personal capacitado" },
  { icon: Layers, text: "Soluciones integrales" },
];

/**
 * Tres planos: foto de fondo, domo 3D y vigilante recortado. El marco conserva
 * la proporción de la foto, así las capas coinciden en cualquier pantalla. En
 * escritorio la portada queda fija mientras el domo se abre con el scroll.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const dome = useRef<DomeState>({ build: 0, open: 0, px: 0, py: 0 });
  const [active, setActive] = useState(true);
  const [flat, setFlat] = useState(true); // anillo plano hasta que el 3D esté listo

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".h-bg", { scale: 1.14, duration: 2.6, ease: "power2.out" }, 0)
        .from(".h-veil", { opacity: 1, duration: 1.4, ease: "power2.inOut" }, 0)
        // Cada línea se ensancha: la tipografía variable "toma posición".
        .from(".h-line > span", { yPercent: 110, fontStretch: "62%", duration: 1.5, stagger: 0.13 }, 0.25)
        .from(".h-in", { y: 26, opacity: 0, duration: 1, stagger: 0.1, clearProps: "transform,opacity" }, 0.85);
    });
    mm.add(DESKTOP, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .to(dome.current, { open: 1, ease: "power1.in" }, 0)
        .to(".h-guard", { scale: 1.13, ease: "none" }, 0)
        .to(".h-bg-scroll", { scale: 1.06, ease: "none" }, 0)
        .to(".h-copy", { y: -90, opacity: 0, ease: "power1.in", duration: 0.38 }, 0.12)
        .to(".h-close", { opacity: 0.45, ease: "power1.in", duration: 0.2 }, 0.3);
    });
    mm.add(POINTER, () => {
      const to = (sel: string, p: "x" | "y") => gsap.quickTo(sel, p, { duration: 0.9, ease: "power3" });
      const [bx, by, gx, gy] = [to(".h-bg-move", "x"), to(".h-bg-move", "y"), to(".h-guard-move", "x"), to(".h-guard-move", "y")];
      const px = gsap.quickTo(dome.current, "px", { duration: 0.8, ease: "power3" });
      const py = gsap.quickTo(dome.current, "py", { duration: 0.8, ease: "power3" });
      const move = (e: PointerEvent) => {
        const x = e.clientX / innerWidth - 0.32;
        const y = e.clientY / innerHeight - 0.5;
        bx(x * 14); by(y * 8); gx(x * -16); gy(y * -5); px(x); py(y);
      };
      const el = root.current!;
      el.addEventListener("pointermove", move);
      return () => el.removeEventListener("pointermove", move);
    });
  }, { scope: root });

  const onReady = useCallback(() => {
    setFlat(false);
    gsap.to(dome.current, { build: 1, duration: 2.6, ease: "power2.inOut" });
  }, []);
  const onFail = useCallback(() => setFlat(true), []);

  return (
    <section ref={root} className="on-dark relative bg-night text-white lg:h-[150svh] motion-reduce:lg:h-auto">
      <div className="relative isolate flex min-h-svh items-end overflow-hidden lg:sticky lg:top-0 lg:h-svh lg:items-center">
        <div className="absolute top-0 left-[calc(50vw-37svh)] -z-10 aspect-[3000/1947] h-[75svh] lg:top-auto lg:bottom-0 lg:left-0 lg:h-auto lg:w-[max(100%,154.1svh)]">
          <div className="h-bg absolute inset-0"><div className="h-bg-scroll absolute inset-0"><div className="h-bg-move absolute -inset-3">
            <Image src="/images/hero-fondo.jpg" alt="Vigilante de seguridad privada frente a la entrada de un edificio corporativo" fill preload sizes="(min-width: 1024px) 100vw, 160vw" className="object-cover" />
          </div></div></div>
          <div className="h-guard absolute inset-0 origin-[32%_96%]"><div className="h-guard-move absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- WebP ya optimizado y compartido con la escena 3D */}
            <img src="/images/hero-vigilante.webp" alt="" className="absolute top-[30%] left-[20%] h-[70%] w-[24%]" />
            <Ring animated className={`absolute top-[62%] left-[32%] w-[48%] -translate-1/2 text-white/80 transition-opacity duration-700 ${flat ? "opacity-100" : "opacity-0"}`} />
            <div className="absolute inset-y-0 left-[-8%] w-[80%]"><DomeLoader state={dome} active={active} onReady={onReady} onFail={onFail} /></div>
          </div></div>
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night from-38% via-night/60 via-58% to-night/10 lg:bg-linear-to-l lg:from-night/95 lg:from-20% lg:via-night/65 lg:via-52% lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-night to-transparent" />
        <div className="h-veil pointer-events-none absolute inset-0 -z-10 bg-night opacity-0" />
        <div className="h-close pointer-events-none absolute inset-0 bg-night opacity-0" />
        <div className="shell pt-[40svh] pb-12 lg:grid lg:grid-cols-[.86fr_1fr] lg:pt-24 lg:pb-10">
          <div className="h-copy lg:col-start-2">
            <h1 className="text-[clamp(2rem,1.1rem+4.3vw,4rem)] uppercase lg:text-[clamp(2.7rem,min(4.6vw,8.6svh),4.7rem)]">
              {["Tu seguridad,", "nuestra", "prioridad"].map((l) => <span key={l} className="h-line block overflow-hidden pb-[.06em]"><span className="block whitespace-nowrap">{l} </span></span>)}
            </h1>
            <p className="h-in mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85">
              Protegemos lo que más importa. Soluciones integrales de seguridad privada diseñadas para brindar tranquilidad, confianza y protección a personas, empresas e instituciones.
            </p>
            <div className="h-in mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#solicitar-servicio" variant="bright">SOLICITAR SERVICIO</ButtonLink>
              <ButtonLink href="#trabaja-con-nosotros" variant="outline">TRABAJA CON NOSOTROS</ButtonLink>
            </div>
            <ul className="h-in mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-6">
              {attributes.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-[0.95rem] font-medium"><Icon size={20} className="text-cyan" aria-hidden="true" />{text}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
