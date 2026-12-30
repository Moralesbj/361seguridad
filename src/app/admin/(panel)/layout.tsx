import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import { Logo } from "@/components/ui/Logo";
import { requireAdmin } from "@/lib/auth";
import { usingLocal } from "@/lib/store";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const { email, store } = await requireAdmin();
  const [applications, quotes] = await Promise.all([store.countNew("postulaciones"), store.countNew("cotizaciones")]);
  const tabs = [
    { href: "/admin", label: "Postulaciones", count: applications },
    { href: "/admin/cotizaciones", label: "Cotizaciones", count: quotes },
    { href: "/admin/catalogo", label: "Vacantes y servicios", count: 0 },
  ];
  return (
    <>
      <header className="on-dark bg-night text-white">
        <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
          <Link href="/" aria-label="Ver el sitio público"><Logo size={44} priority /></Link>
          <nav aria-label="Panel" className="order-last flex w-full gap-1 overflow-x-auto lg:order-none lg:w-auto lg:flex-1">
            {tabs.map((t) => (
              <Link key={t.href} href={t.href} className="flex min-h-11 items-center gap-2 rounded-full px-4 font-medium whitespace-nowrap transition hover:bg-white/10">
                {t.label}{t.count > 0 && <span className="rounded-full bg-cyan px-2 text-sm font-bold text-night" aria-label={`${t.count} nuevas`}>{t.count}</span>}
              </Link>
            ))}
          </nav>
          <form action={logout} className="ml-auto flex items-center gap-4 text-sm">
            <span className="hidden text-white/75 sm:inline">{email}</span>
            <button className="min-h-11 font-bold underline underline-offset-4 hover:text-cyan">Cerrar sesión</button>
          </form>
        </div>
      </header>
      {usingLocal && <p className="bg-[#fff4d6] px-5 py-2.5 text-center text-sm text-night">Modo de desarrollo: los registros se guardan en la carpeta .data de este equipo. No uses datos reales.</p>}
      <main className="shell py-10">{children}</main>
    </>
  );
}
