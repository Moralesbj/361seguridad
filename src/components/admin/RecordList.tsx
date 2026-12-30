import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PAGE_SIZE } from "@/lib/store/types";

export type Search = { estado?: string; cargo?: string; q?: string; pagina?: string };

export async function readFilter(searchParams: Promise<Record<string, string | string[] | undefined>>) {
  const raw = await searchParams;
  const one = (k: string) => (typeof raw[k] === "string" && raw[k] ? (raw[k] as string).slice(0, 100) : undefined);
  return { estado: one("estado"), cargo: one("cargo"), q: one("q"), page: Math.min(Math.max(1, Math.trunc(Number(one("pagina"))) || 1), 10000) };
}

export const formatDate = (iso: string) => new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" }).format(new Date(iso));

const input = "min-h-11 rounded-lg border border-[#8596a9] bg-white px-3 text-night";

export function Filters({ selects, q, placeholder }: { selects: { name: string; label: string; all: string; value?: string; options: readonly (readonly [string, string])[] }[]; q?: string; placeholder: string }) {
  return (
    <form className="mt-6 flex flex-wrap gap-3" role="search">
      <input type="search" name="q" defaultValue={q} placeholder={placeholder} aria-label={placeholder} className={`${input} w-full sm:w-64`} />
      {selects.map((s) => (
        <select key={s.name} name={s.name} defaultValue={s.value ?? ""} aria-label={s.label} className={`${input} max-w-full`}>
          <option value="">{s.all}</option>
          {s.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ))}
      <button className="min-h-11 rounded-lg bg-deep px-5 font-bold text-white transition hover:bg-night">Filtrar</button>
    </form>
  );
}

export function RecordRow({ title, subtitle, date, status, fresh, children }: { title: string; subtitle: string; date: string; status: string; fresh: boolean; children: ReactNode }) {
  return (
    <li>
      <details className="group border-b border-line bg-white">
        <summary className="grid list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 p-4 transition hover:bg-mist/60 sm:grid-cols-[1.4fr_1.2fr_auto_9rem_auto] sm:px-6 [&::-webkit-details-marker]:hidden">
          <span className="font-bold break-words text-night">{title}</span>
          <span className="order-3 col-span-2 sm:order-none sm:col-span-1">{subtitle}</span>
          <span className="order-4 text-sm sm:order-none">{formatDate(date)}</span>
          <span className={`order-5 justify-self-start rounded-full px-3 py-1 text-sm font-bold sm:order-none ${fresh ? "bg-cyan/25 text-[#054a77]" : "bg-mist"}`}>{status}</span>
          <ChevronDown size={20} className="order-2 transition-transform group-open:rotate-180 sm:order-none" aria-hidden="true" />
        </summary>
        <div className="border-t border-line bg-mist/50 p-4 sm:p-6">{children}</div>
      </details>
    </li>
  );
}

export function Details({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([k, v]) => <div key={k}><dt className="text-sm">{k}</dt><dd className="mt-0.5 font-medium break-words whitespace-pre-line text-night">{v || "Sin información"}</dd></div>)}
    </dl>
  );
}

export function Pagination({ total, page, query }: { total: number; page: number; query: Record<string, string | undefined> }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(Object.entries(query).filter(([, v]) => v)) as Record<string, string>, pagina: String(p) })}`;
  if (pages === 1) return null;
  return (
    <nav aria-label="Paginación" className="mt-6 flex items-center justify-between">
      {page > 1 ? <Link href={href(page - 1)} className="font-bold text-deep underline">Anterior</Link> : <span />}
      <span>Página {page} de {pages}</span>
      {page < pages ? <Link href={href(page + 1)} className="font-bold text-deep underline">Siguiente</Link> : <span />}
    </nav>
  );
}
