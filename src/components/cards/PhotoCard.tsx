import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const scale = {
  sm: { title: "text-xl", text: "text-[0.95rem]", pad: "p-5" },
  md: { title: "text-2xl", text: "text-base", pad: "p-6" },
  lg: { title: "text-[1.7rem] sm:text-4xl", text: "text-lg max-w-md", pad: "p-6 lg:p-8" },
};

type Props = {
  image: string;
  alt: string;
  /** Encuadre (object-position). */
  focus?: string;
  sizes: string;
  title: string;
  text: string;
  /** Datos secundarios: progresivos con ratón, a la vista en tableta. En celular se leen en la página del servicio. */
  details?: string[];
  icon?: LucideIcon;
  href: string;
  cta: string;
  size?: keyof typeof scale;
  /** `panel`: vive en una fila `.panels` y su texto aparece al abrirse. */
  variant?: "cover" | "panel";
  /** Alto mínimo según la cuadrícula; la tarjeta crece si el texto lo pide. */
  className?: string;
};

/** Fotografía a sangre, degradado marino y pie con acción. Toda la tarjeta es enlace. */
export function PhotoCard({ image, alt, focus, sizes, title, text, details, icon: Icon, href, cta, size = "md", variant = "cover", className = "" }: Props) {
  const s = scale[size];
  const panel = variant === "panel";
  return (
    <article className={`glow group flex h-full flex-col justify-end overflow-clip rounded-2xl bg-night text-white ring-1 ring-white/15 transition duration-500 ease-guard hover:-translate-y-1 hover:shadow-[0_28px_50px_-26px_rgb(5_131_198/.8)] ${className}`}>
      <div className={`absolute inset-y-0 -z-10 ${panel ? "inset-x-0 wide:inset-x-auto wide:left-1/2 wide:w-[38rem] wide:-translate-x-1/2" : "inset-x-0"}`}>
        <div className="absolute -inset-2.5 transition-transform duration-700 ease-guard [transform:translate(calc(var(--px)*-14px),calc(var(--py)*-14px))]">
          <Image src={image} alt={alt} fill sizes={sizes} style={{ objectPosition: focus }} className="object-cover saturate-[.72] transition duration-[1.1s] ease-guard group-hover:scale-[1.06] group-hover:saturate-100" />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-deep/12 transition-opacity duration-500 group-hover:opacity-0" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-night/80 to-transparent" />
      {Icon && <Icon size={size === "lg" ? 34 : 28} strokeWidth={1.5} aria-hidden="true" className={`absolute top-5 text-cream drop-shadow-[0_1px_6px_rgb(1_26_56/.9)] transition-transform duration-500 ease-guard group-hover:-translate-y-0.5 group-hover:scale-110 ${size === "lg" ? "left-6 lg:top-8 lg:left-8" : size === "md" ? "left-6 top-6" : "left-5"}`} />}
      {/* El degradado nace del bloque de texto: si el texto crece, la zona oscura también. */}
      <div className={`relative z-2 mt-16 before:absolute before:inset-0 before:-top-16 before:-z-10 before:bg-linear-to-t before:from-night before:from-15% before:via-night/75 before:via-60% before:to-transparent ${s.pad}`}>
        <h3 className={`${s.title} ${panel ? "wide:max-w-[12rem]" : ""}`}>{title}</h3>
        {panel ? (
          <div className="more"><p className={`mt-2 leading-relaxed text-white/85 wide:w-[22rem] ${s.text}`}>{text}</p></div>
        ) : (
          <p className={`mt-1.5 leading-snug text-white/85 ${s.text}`}>{text}</p>
        )}
        {details && (
          <div className="more max-md:hidden">
            <ul className={`text-[0.95rem] text-white/90 ${size === "lg" ? "grid gap-x-6 sm:grid-cols-2" : ""}`}>
              {details.map((d) => <li key={d} className="relative mt-2 pl-4 leading-snug before:absolute before:top-[.55em] before:left-0 before:size-1.5 before:rounded-full before:bg-cream">{d}</li>)}
            </ul>
          </div>
        )}
        <Link href={href} aria-label={`${cta}: ${title}`} className="mt-4 flex min-h-11 items-center justify-between gap-3 border-t border-white/25 pt-3 text-[0.95rem] font-bold transition-colors duration-500 group-hover:border-cream/70 after:absolute after:inset-0 after:-top-[100rem]">
          <span className="truncate">{cta}</span>
          <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-cyan transition-transform duration-500 ease-guard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
