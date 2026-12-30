import { QuoteForm } from "@/components/forms/QuoteForm";
import { Reveal } from "@/components/motion/Reveal";
import { Ring } from "@/components/ui/Ring";

const steps = [
  "Nos cuentas qué necesitas proteger.",
  "Revisamos tu caso y te contactamos para resolver dudas.",
  "Recibes las alternativas de servicio que aplican.",
];

export function QuoteSection() {
  return (
    <section id="solicitar-servicio" className="on-dark relative isolate overflow-hidden bg-night py-16 text-white lg:py-24">
      <div className="aurora absolute -top-40 -left-40 -z-10 size-[46rem] rounded-full bg-electric/45" />
      <div className="aurora absolute -right-52 -bottom-52 -z-10 size-[40rem] rounded-full bg-cyan/20 [animation-delay:-8s]" />
      <Ring className="absolute -bottom-[34rem] -left-80 -z-10 w-[56rem] rotate-[35deg] text-white/25" />
      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_1.1fr] lg:gap-12 wide:gap-20">
        <div>
          <Reveal kind="lines"><h2 className="h-section uppercase lg:text-[clamp(2.4rem,3.7vw,3.6rem)]">Encuentra la solución de seguridad que necesitas</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">Cuéntanos qué necesitas proteger y nuestro equipo podrá orientarte sobre las alternativas de seguridad disponibles.</p></Reveal>
          <Reveal stagger="li" className="mt-10">
            <ol>
              {steps.map((s, i) => (
                <li key={s} className="relative flex gap-5 pb-8 text-lg last:pb-0 not-last:before:absolute not-last:before:top-11 not-last:before:bottom-0 not-last:before:left-[1.35rem] not-last:before:w-px not-last:before:bg-linear-to-b not-last:before:from-cyan not-last:before:to-cyan/10">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-cyan bg-night/60 font-bold text-cyan">{i + 1}</span><span className="pt-2">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <Reveal delay={0.1}><QuoteForm /></Reveal>
      </div>
    </section>
  );
}
