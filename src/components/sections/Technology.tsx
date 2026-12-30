"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Particles } from "@/components/ui/Particles";
import { Ring } from "@/components/ui/Ring";
import { Spotlight } from "@/components/ui/Spotlight";
import { technology } from "@/content/sections";

/** Trazos desde cada panel hasta el visor, en porcentaje del área (3 por lado). */
const beams = [0, 1, 2, 3, 4, 5].map((i) => {
  const left = i < 3;
  const y = [16.7, 50, 83.3][i % 3];
  const [from, mid] = left ? [28.5, 37] : [71.5, 63];
  return `M${from} ${y}C${mid} ${y} ${mid} 50 50 50`;
});

/**
 * Consola de control: elegir una función enciende su conexión, gira el anillo
 * y cambia la imagen del visor. No muestra cifras ni datos simulados.
 */
export function Technology() {
  const [active, setActive] = useState(0);
  return (
    <section id="tecnologia" className="on-dark relative isolate overflow-hidden bg-night py-16 text-white lg:py-24">
      <div className="absolute top-1/2 left-1/2 -z-10 size-[80rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(5_131_198/.38),transparent)]" />
      <div className="grid-lines absolute inset-0 -z-10" />
      <Particles className="-z-10" />
      <div className="shell relative">
        <Reveal kind="lines" className="mx-auto max-w-5xl lg:text-center"><h2 className="h-section uppercase">Tecnología, control y protección inteligente</h2></Reveal>
        <Reveal delay={0.15}><p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 lg:mx-auto lg:text-center">Seguridad respaldada por tecnología y control permanente. Elige una función para ver cómo encaja en la operación.</p></Reveal>

        <div className="relative mt-12 lg:mt-16">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 hidden size-full lg:block" fill="none">
            {beams.map((d, i) => (
              <g key={d}>
                <path d={d} stroke="#0583c6" strokeOpacity={i === active ? 0.9 : 0.35} strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="transition-all duration-500" />
                <path d={d} pathLength={1} stroke="#62b1d9" strokeWidth={i === active ? 3 : 1.6} vectorEffect="non-scaling-stroke" strokeLinecap="round" className="beam" style={{ animationDelay: `${i * -0.7}s`, animationDuration: i === active ? "1.5s" : undefined }} />
              </g>
            ))}
          </svg>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[1fr_1.15fr_1fr] lg:grid-rows-3 lg:gap-x-8 lg:gap-y-5 wide:gap-x-16">
            <Reveal className="relative mx-auto mb-2 aspect-square w-full max-w-[17rem] col-span-2 sm:mb-6 sm:max-w-[22rem] lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:max-w-none lg:self-center">
              <div className="absolute inset-0 rounded-full bg-night" />
              <div className="absolute inset-0 text-corporate transition-transform duration-1000 ease-guard" style={{ transform: `rotate(${active * 60}deg)` }}><Ring className="size-full" /></div>
              <div className="absolute inset-[9%] overflow-hidden rounded-full bg-slate shadow-[0_0_80px_rgb(5_131_198/.5)]">
                {technology.map((t, i) => (
                  <Image key={t.title} src={t.image} alt={i === active ? t.alt : ""} aria-hidden={i !== active} fill sizes="(min-width:1024px) 29rem, 22rem" className={`object-cover saturate-[.35] transition duration-700 ${i === active ? "scale-100 opacity-100" : "scale-125 opacity-0"}`} />
                ))}
                <div className="absolute inset-0 bg-electric/20" />
                <div className="radar absolute inset-0 rounded-full" />
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_90px_rgb(1_26_56/.85)]" />
              </div>
            </Reveal>
            {/* Celular: los botones son fichas de dos por fila y la explicación se lee aquí. */}
            <p aria-live="polite" className="col-span-2 mb-2 min-h-[5.2rem] text-center leading-relaxed text-white/85 sm:hidden"><strong className="block text-lg text-white">{technology[active].title}</strong>{technology[active].text}</p>
            <Spotlight as="div" className="contents">
              {technology.map((t, i) => {
                const on = i === active;
                const Icon = t.icon;
                return (
                  <button key={t.title} type="button" aria-pressed={on} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    className={`glow group flex flex-col justify-start rounded-2xl border p-4 text-left sm:p-5 backdrop-blur-md transition duration-500 lg:p-6 ${i < 3 ? "lg:col-start-1" : "lg:col-start-3"} ${["lg:row-start-1", "lg:row-start-2", "lg:row-start-3"][i % 3]} ${on ? "border-cyan/70 bg-corporate/20" : "border-white/12 bg-white/[.045] hover:bg-white/[.08]"}`}>
                    <span className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4 lg:flex-col lg:gap-3 wide:flex-row wide:gap-4">
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition duration-500 ${on ? "bg-cream text-night" : "bg-white/10 text-cyan"}`}><Icon size={20} aria-hidden="true" /></span>
                      <span>
                        <span className="block text-[0.95rem] leading-snug font-bold sm:text-lg">{t.title}</span>
                        <span className="mt-1.5 hidden leading-relaxed text-white/75 sm:block">{t.text}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </Spotlight>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-[0.95rem] leading-relaxed text-white/70 lg:text-center">Los medios disponibles se definen para cada servicio, según la modalidad contratada y las condiciones de la instalación.</p>
      </div>
    </section>
  );
}
