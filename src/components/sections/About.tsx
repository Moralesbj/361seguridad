import Image from "next/image";
import { InfoCard } from "@/components/cards/InfoCard";
import { Parallax, Reveal, ScrollText } from "@/components/motion/Reveal";
import { about } from "@/content/sections";

export function About() {
  return (
    <section id="nosotros" className="bg-white py-16 lg:py-24">
      <div className="shell">
        <Reveal kind="lines"><h2 className="h-section text-night uppercase">Comprometidos con tu seguridad</h2></Reveal>
        <div className="mt-7 grid gap-6 lg:mt-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <ScrollText text={about.intro} className="text-[clamp(1.3rem,1rem+1.35vw,2.1rem)] leading-[1.3] font-semibold text-deep" />
          <Reveal><p className="text-lg leading-relaxed">{about.history}</p></Reveal>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <Reveal kind="image" className="relative aspect-4/3 overflow-hidden rounded-2xl bg-night md:col-span-2 md:aspect-video lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[34rem]">
            <Parallax className="absolute inset-0"><Image src="/images/nosotros-retrato.jpg" alt="Vigilante uniformado en su puesto" fill sizes="(min-width:1024px) 75vw, 130vw" className="object-cover object-[82%_50%]" /></Parallax>
          </Reveal>
          <Reveal className="lg:col-span-5"><InfoCard title="Misión" text={about.mission} tone="navy" size="lg" className="lg:justify-center" /></Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}><InfoCard title="Visión" text={about.vision} tone="mist" size="lg" className="lg:justify-center" /></Reveal>
          <div className="mt-6 md:col-span-2 lg:col-span-12">
            <h3 className="text-xl text-night">Nuestros valores</h3>
            {/* Piezas pequeñas: caben dos por fila en el celular. */}
            <Reveal stagger="li" className="mt-4">
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                {about.values.map((v) => <li key={v.title}><InfoCard {...v} tone="white" size="sm" className="min-h-32" /></li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
