import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/config/company";
import { services } from "@/content/services";
import { getHiddenCatalog } from "@/lib/store";
import { navigation } from "./Header.nav";

const link = "inline-block py-1.5 text-white/75 transition hover:text-cyan";

export async function Footer() {
  const hidden = await getHiddenCatalog();
  return (
    <footer className="on-dark overflow-hidden border-t border-white/10 bg-night text-[0.95rem] text-white/75">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1.4fr]">
        <div>
          <Logo size={72} />
          <p className="mt-6 max-w-xs leading-relaxed">{company.description}</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="mb-3 text-base text-white">Navegación</h2>
          <ul>{navigation.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Servicios">
          <h2 className="mb-3 text-base text-white">Servicios</h2>
          <ul className="sm:columns-2 sm:gap-8">
            {services.filter((s) => !hidden.has(`servicio:${s.slug}`)).map((s) => <li key={s.slug} className="break-inside-avoid"><Link href={`/servicios/${s.slug}`} className={link}>{s.title}</Link></li>)}
          </ul>
        </nav>
      </div>
      <p aria-hidden="true" className="pointer-events-none overflow-hidden text-center text-[10.9vw] leading-[.8] font-extrabold whitespace-nowrap select-none [font-stretch:104%]">
        <span className="block translate-y-[14%] bg-linear-to-b from-corporate/70 to-night bg-clip-text text-transparent">{company.name}</span>
      </p>
      <div className="relative border-t border-white/10 bg-night">
        <div className="shell flex flex-col gap-3 py-6 pr-20 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName ?? company.name}{company.nit && `, NIT ${company.nit}`}. Todos los derechos reservados.</p>
          <p className="flex flex-wrap gap-x-6">
            <Link href="/politica-de-privacidad" className={link}>Política de privacidad</Link>
            <Link href="/tratamiento-de-datos" className={link}>Tratamiento de datos personales</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
