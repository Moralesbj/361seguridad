import { even, servicesGrid, serviceSpots } from "@/components/cards/layouts";
import { PhotoCard } from "@/components/cards/PhotoCard";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { services } from "@/content/services";

export function Services({ hidden }: { hidden: Set<string> }) {
  const visible = services.filter((s) => !hidden.has(`servicio:${s.slug}`));
  const full = visible.length === services.length;
  return (
    <section id="servicios" className="on-dark relative isolate bg-night py-16 text-white lg:py-24">
      <div className="grid-lines absolute inset-0 -z-10" />
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <Reveal kind="lines"><h2 className="h-section">Soluciones integrales de seguridad para cada necesidad</h2></Reveal>
          <Reveal delay={0.15}><p className="max-w-xl text-lg leading-relaxed text-white/80">Contamos con diferentes modalidades de seguridad y protección, adaptadas a las necesidades de cada cliente y sector.</p></Reveal>
        </div>
        <Reveal stagger="ul > li:not(article li)" className="mt-10 lg:mt-14">
          <Spotlight className={full ? servicesGrid : even}>
            {visible.map((s) => {
              const lead = full && s.slug === "vigilancia-fisica";
              const tall = full && s.slug === "escoltas";
              return (
                <li key={s.slug} className={full ? serviceSpots[s.slug] : ""}>
                  <PhotoCard
                    image={s.image} alt={s.imageAlt} focus={s.focus} icon={s.icon} title={s.title}
                    text={lead ? s.summary : s.brief} details={s.uses.slice(0, lead ? 4 : 2)}
                    href={`/servicios/${s.slug}`} cta="Conocer servicio"
                    size={lead ? "lg" : tall ? "md" : "sm"}
                    sizes={lead ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw"}
                    className={lead || tall ? "min-h-[25rem]" : "min-h-[16rem]"}
                  />
                </li>
              );
            })}
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
