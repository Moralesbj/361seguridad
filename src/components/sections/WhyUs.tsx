"use client";

import { useRef } from "react";
import { InfoCard } from "@/components/cards/InfoCard";
import { gsap, MOTION, useGSAP } from "@/components/motion/gsap";
import { Reveal } from "@/components/motion/Reveal";
import { Ring } from "@/components/ui/Ring";
import { reasons } from "@/content/sections";

/**
 * El título ocupa su propia celda y la primera razón manda en la composición:
 * su anillo de 361 marcas se completa mientras se recorre la sección.
 */
export function WhyUs() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(".dial", { "--sweep": "0deg" }, { "--sweep": "360deg", ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 85%", scrub: 0.5 } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="por-que-elegirnos" className="bg-mist py-16 lg:py-24">
      <Reveal stagger="li" className="shell">
        <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-3 lg:gap-5">
          <div className="mb-5 md:col-span-2 lg:mb-0 lg:pr-10">
            <h2 className="h-section text-night">Tu tranquilidad comienza con una buena decisión</h2>
          </div>
          <ul className="contents">
            {reasons.map((r, i) => (
              <li key={r.title} className={i === 0 ? "md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1" : i === reasons.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}>
                {i === 0 ? (
                  <InfoCard {...r} tone="navy" size="lg" className="min-h-72">
                    <span aria-hidden="true" className="absolute -top-24 -right-24 -z-10 block size-72 lg:size-80 wide:-top-20 wide:-right-20 wide:size-[25rem]">
                      <Ring className="absolute inset-0 text-white/15" />
                      <span className="dial absolute inset-0"><Ring className="size-full text-cyan" /></span>
                    </span>
                  </InfoCard>
                ) : <InfoCard {...r} layout="row" />}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
