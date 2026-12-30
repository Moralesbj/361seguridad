"use client";

import { FileText, MessagesSquare, MousePointerClick } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JobCard } from "@/components/cards/JobCard";
import { even, jobsGrid } from "@/components/cards/layouts";
import { JobApplicationForm } from "@/components/forms/JobApplicationForm";
import { Parallax, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Ring } from "@/components/ui/Ring";
import { jobs } from "@/content/jobs";

const process = [
  { icon: MousePointerClick, title: "Eliges el cargo", text: "Revisa las opciones y toca Postularme en la que va contigo." },
  { icon: FileText, title: "Completas cuatro pasos", text: "Tus datos, tu contacto, tu experiencia y tu hoja de vida en PDF." },
  { icon: MessagesSquare, title: "Revisamos tu perfil", text: "Si avanzas en el proceso, te contactamos al celular o correo que dejes." },
];

/** Portal de empleo. `closed` trae los cargos ocultos desde el panel. */
export function Recruitment({ closed, as: Title = "h2" }: { closed: string[]; as?: "h1" | "h2" }) {
  const open = jobs.filter((j) => !closed.includes(j.slug));
  const full = open.length === jobs.length;
  const [role, setRole] = useState("");
  const form = useRef<HTMLDivElement>(null);

  // Permite compartir una vacante: /trabaja-con-nosotros?cargo=escolta
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("cargo");
    if (slug && open.some((j) => j.slug === slug)) apply(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function apply(slug: string) {
    setRole(slug);
    form.current?.scrollIntoView();
    form.current?.focus({ preventScroll: true });
  }

  return (
    <section id="trabaja-con-nosotros" className="bg-mist">
      <div className="on-dark relative isolate overflow-hidden bg-linear-to-br from-deep via-[#044a7c] to-night text-white">
        <Ring className="absolute top-1/2 left-[72%] -z-10 hidden w-[62rem] -translate-1/2 text-white/20 lg:block" />
        <div className="shell grid gap-10 pt-32 pb-40 lg:min-h-[48rem] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-8 lg:pb-52">
          <div className="relative z-10">
            <Reveal kind="lines"><Title className="text-[clamp(1.9rem,1rem+4vw,4.3rem)] uppercase lg:text-[clamp(2.6rem,4.4vw,4.3rem)]">Construye tu futuro con <span className="whitespace-nowrap">361 SEGURIDAD</span></Title></Reveal>
            <Reveal delay={0.15} className="max-w-xl">
              <p className="mt-7 text-xl leading-relaxed">Estamos buscando personas comprometidas, responsables y con vocación de servicio. Queremos que hagas parte de nuestro equipo.</p>
              <p className="mt-4 text-lg leading-relaxed text-white/90">Valoramos lo que sabes hacer y tus ganas de aprender. Todas las personas son bienvenidas a postularse, sin distinción de género, origen o condición.</p>
              <ButtonLink href="#vacantes" variant="bright" className="mt-8">Ver oportunidades</ButtonLink>
            </Reveal>
          </div>
          <Reveal kind="image" className="relative aspect-4/5 w-full max-w-md justify-self-center overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-30px_rgb(1_26_56/.9)] lg:max-w-none">
            <Parallax className="absolute inset-0"><Image src="/images/equipo-portada.jpg" alt="Integrante de un equipo de seguridad con chaleco reflectivo" fill preload={Title === "h1"} sizes="(min-width:1024px) 75vw, 130vw" className="object-cover object-[63%_50%]" /></Parallax>
          </Reveal>
        </div>
      </div>

      <div className="shell relative z-10 -mt-24 lg:-mt-32">
        <Reveal>
          <ol className="grid overflow-hidden rounded-2xl bg-night text-white shadow-[0_40px_80px_-35px_rgb(1_26_56/.8)] md:grid-cols-3">
            {process.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative border-white/10 p-6 not-first:border-t md:not-first:border-t-0 md:not-first:border-l lg:p-9">
                <span className="flex items-center gap-3 text-cyan"><span className="text-4xl font-extrabold text-cream [font-stretch:125%]">{i + 1}</span><Icon size={24} aria-hidden="true" /></span>
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <div id="vacantes" className="shell pt-16 pb-16 lg:pt-24 lg:pb-24">
        <Reveal kind="lines"><h3 className="text-3xl text-night sm:text-4xl">Elige el cargo que va contigo</h3></Reveal>
        {open.length === 0 && <p className="mt-4 text-lg leading-relaxed">No hay vacantes abiertas en este momento. Vuelve a visitarnos pronto.</p>}
        <Reveal stagger="ul > li:not(article li)" className="mt-8 lg:mt-10">
          <ul className={full ? jobsGrid : even}>
            {open.map((job) => {
              const lead = full && job.slug === "vigilante";
              const last = full && job.slug === "otros";
              return (
                <li key={job.slug} className={lead ? "md:col-span-2" : last ? "lg:col-span-2 wide:col-span-1" : ""}>
                  <JobCard job={job} selected={job.slug === role} onApply={apply} photo={lead ? { src: "/images/vacante-vigilantes.jpg", focus: "45% 50%" } : undefined} wide={last} />
                </li>
              );
            })}
          </ul>
        </Reveal>
        <div ref={form} id="postulacion" tabIndex={-1} className="mt-16 scroll-mt-6 outline-none! lg:mt-20">
          {open.length > 0 && <JobApplicationForm role={role} onRole={setRole} roles={open.map((j) => [j.slug, j.title] as const)} />}
        </div>
      </div>
    </section>
  );
}
