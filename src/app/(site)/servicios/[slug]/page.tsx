import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoCard } from "@/components/cards/PhotoCard";
import { Parallax, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Spotlight } from "@/components/ui/Spotlight";
import { getService, services } from "@/content/services";
import { getHiddenCatalog } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.summary, alternates: { canonical: `/servicios/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  const hidden = await getHiddenCatalog();
  if (!service || hidden.has(`servicio:${service.slug}`)) notFound();
  // Los cuatro que siguen en el catálogo; así cada página recomienda unos distintos.
  const at = services.indexOf(service);
  const others = [...services.slice(at + 1), ...services.slice(0, at)].filter((s) => !hidden.has(`servicio:${s.slug}`)).slice(0, 4);

  return (
    <>
      <section className="on-dark relative isolate flex min-h-[78svh] items-end overflow-hidden bg-night text-white">
        <Parallax className="absolute inset-0 -z-20"><Image src={service.cover ?? service.image} alt={service.imageAlt} fill preload sizes="100vw" style={{ objectPosition: service.focus }} className="object-cover" /></Parallax>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/55 via-45% to-night/20 lg:bg-linear-to-r lg:from-night/90 lg:via-night/45 lg:to-transparent" />
        <div className="shell pt-36 pb-14 lg:pb-20">
          <Reveal kind="lines"><h1 className="max-w-5xl text-[clamp(2.2rem,1.2rem+4.4vw,5.2rem)]">{service.title}</h1></Reveal>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{service.summary}</p>
          <ButtonLink href={`/?servicio=${service.slug}#solicitar-servicio`} variant="bright" className="mt-8">Solicitar cotización</ButtonLink>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14 wide:gap-24">
          <div>
            <p className="text-xl leading-relaxed text-night">{service.detail}</p>
            <h2 className="mt-12 text-2xl text-night">Dónde suele ser útil</h2>
            <Reveal stagger="li"><ul className="mt-5 grid gap-3 sm:grid-cols-2">{service.uses.map((u) => <li key={u} className="flex h-full gap-3 rounded-2xl bg-mist p-5 text-lg leading-snug text-night transition duration-500 hover:bg-white hover:shadow-[0_24px_44px_-28px_rgb(1_26_56/.45)] hover:ring-1 hover:ring-cyan"><Check size={22} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />{u}</li>)}</ul></Reveal>
          </div>
          <div className="on-dark self-start rounded-2xl bg-night p-7 text-white sm:p-10">
            <h2 className="text-2xl">Ten esto a la mano para cotizar</h2>
            <ul className="mt-5 divide-y divide-white/15">{service.prepare.map((p) => <li key={p} className="py-3.5">{p}</li>)}</ul>
            <p className="mt-5 leading-relaxed text-white/80">Si aún no tienes toda la información, escríbenos igual. El alcance final se define contigo.</p>
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <nav aria-label="Otros servicios" className="bg-mist py-16 lg:py-20">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2 className="text-3xl text-night">Otros servicios</h2>
              <Link href="/#servicios" className="inline-flex min-h-11 items-center font-bold text-deep underline decoration-cyan decoration-2 underline-offset-6 transition hover:text-night">Ver todos los servicios</Link>
            </div>
            <Spotlight className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 wide:grid-cols-4">
              {others.map((s, i) => (
                <li key={s.slug} className={i === 3 ? "lg:hidden wide:block" : ""}>
                  <PhotoCard size="sm" image={s.image} alt={s.imageAlt} focus={s.focus} icon={s.icon} title={s.title} text={s.brief} href={`/servicios/${s.slug}`} cta="Conocer servicio" sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="min-h-[16rem] lg:min-h-[20rem]" />
                </li>
              ))}
            </Spotlight>
          </div>
        </nav>
      )}
    </>
  );
}
