import { PhotoCard } from "@/components/cards/PhotoCard";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { sectors } from "@/content/sections";

/** Portátil: 3 + 2 + 3 piezas panorámicas. */
const laptop = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
/** Escritorio grande: dos filas de cuatro paneles; cada una arranca con uno abierto. */
const rows = [{ from: 0, open: 0 }, { from: 4, open: 3 }];

export function Sectors() {
  return (
    <section id="sectores" className="bg-white py-16 lg:py-24">
      <div className="shell">
        <Reveal kind="lines"><h2 className="h-section max-w-4xl text-night">Seguridad especializada para cada sector</h2></Reveal>
        <Reveal stagger=".panels > li" className="mt-10 lg:mt-14">
          <Spotlight as="div" className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5 wide:grid-cols-1">
            {rows.map(({ from, open }) => (
              <ul key={from} className="panels contents wide:flex wide:h-[25rem] wide:gap-5">
                {sectors.slice(from, from + 4).map((s, i) => (
                  <li key={s.title} className={`${laptop[from + i]} ${i === open ? "is-open" : ""}`}>
                    <PhotoCard
                      variant="panel" size="md" image={s.image} alt={s.alt} title={s.title} text={s.text}
                      href={`/?instalacion=${s.place}#solicitar-servicio`} cta="Cotizar"
                      sizes="(min-width:1440px) 38rem, (min-width:1024px) 48vw, (min-width:768px) 50vw, 100vw"
                      className="min-h-[15rem] md:min-h-[17rem] lg:min-h-[21rem]"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
