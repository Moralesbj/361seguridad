import { Check, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { Job } from "@/content/jobs";

type Props = {
  job: Job;
  selected: boolean;
  onApply: (slug: string) => void;
  /** Con foto, la tarjeta pasa a dos cuerpos: retrato y ficha. */
  photo?: { src: string; focus?: string };
  /** En portátil ocupa dos columnas: el contenido se reparte a lo ancho. */
  wide?: boolean;
};

/** Ficha de vacante: cargo, lugar, requisitos y acción, siempre en el mismo orden. */
export function JobCard({ job, selected, onApply, photo, wide }: Props) {
  const { slug, title, text, icon: Icon, requirements, location, type } = job;
  return (
    <article className={`group flex h-full overflow-clip rounded-2xl bg-white ring-1 transition duration-500 ease-guard hover:-translate-y-1 hover:shadow-[0_24px_44px_-26px_rgb(1_26_56/.5)] ${photo ? "flex-col md:flex-row" : ""} ${selected ? "ring-2 ring-electric" : "ring-line/80 hover:ring-cyan"}`}>
      {photo && (
        <div className="relative aspect-video shrink-0 overflow-clip bg-night md:aspect-auto md:w-[42%]">
          <Image src={photo.src} alt="" fill sizes="(min-width:1024px) 20rem, (min-width:768px) 40vw, 100vw" style={{ objectPosition: photo.focus }} className="object-cover saturate-[.75] transition duration-[1.1s] ease-guard group-hover:scale-[1.05] group-hover:saturate-100" />
          <div className="absolute inset-0 bg-linear-to-t from-night/60 to-deep/15" />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-electric transition-transform duration-500 ease-guard group-hover:scale-110" />
          <h4 className={`leading-tight font-bold text-night ${photo ? "text-2xl" : "text-lg"}`}>{title}</h4>
        </div>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem] text-slate/85">
          <span className="flex items-center gap-1.5"><MapPin size={16} aria-hidden="true" className="text-deep" />{location ?? "Ubicación por confirmar"}</span>
          {type && <span className="flex items-center gap-1.5"><Clock size={16} aria-hidden="true" className="text-deep" />{type}</span>}
        </p>
        <div className={`mt-4 mb-5 ${wide && !photo ? "space-y-4 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:space-y-0 wide:block wide:space-y-4" : "space-y-4"}`}>
          <p className="leading-relaxed">{text}</p>
          <div>
            <p className="text-[0.95rem] font-bold text-night">Requisitos principales</p>
            <ul className="mt-1.5 space-y-1.5 text-[0.95rem]">
              {requirements.map((r) => <li key={r} className="flex gap-2 leading-snug"><Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-electric" />{r}</li>)}
            </ul>
          </div>
        </div>
        <Button type="button" variant="solid" aria-label={`Postularme como ${title}`} aria-pressed={selected} onClick={() => onApply(slug)} className={`mt-auto w-full text-sm! ${photo ? "sm:w-fit" : wide ? "lg:w-fit wide:w-full" : ""}`}>POSTULARME</Button>
      </div>
    </article>
  );
}
