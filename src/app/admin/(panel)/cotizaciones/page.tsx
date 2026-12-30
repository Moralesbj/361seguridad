import { RecordControls } from "@/components/admin/RecordControls";
import { Details, Filters, Pagination, readFilter, RecordRow } from "@/components/admin/RecordList";
import { requireAdmin } from "@/lib/auth";
import { labelOf, quoteStatus } from "@/lib/options";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function QuotesPage({ searchParams }: Props) {
  const { store } = await requireAdmin();
  const filter = await readFilter(searchParams);
  const { rows, total } = await store.listQuotes(filter);
  const { page, ...query } = filter;
  return (
    <>
      <h1 className="text-3xl text-night">Solicitudes de cotización</h1>
      <Filters q={filter.q} placeholder="Buscar por empresa o persona" selects={[{ name: "estado", label: "Estado", all: "Todos los estados", value: filter.estado, options: quoteStatus }]} />
      <p className="mt-6 mb-3" role="status">{total === 1 ? "1 solicitud" : `${total} solicitudes`}</p>
      {rows.length === 0 && <p className="rounded-xl bg-white p-8">No hay solicitudes con estos filtros. Las nuevas aparecerán aquí cuando alguien envíe el formulario.</p>}
      <ul className="overflow-hidden rounded-xl">
        {rows.map((r) => (
          <RecordRow key={r.id} title={r.nombre} subtitle={labelOf("servicio", r.servicio)} date={r.created_at} fresh={r.estado === "nuevo"} status={quoteStatus.find(([v]) => v === r.estado)?.[1] ?? r.estado}>
            <Details items={[
              ["Contacto", r.contacto],
              ["Teléfono", <a key="t" href={`tel:${r.telefono}`} className="underline">{r.telefono}</a>],
              ["Correo", <a key="m" href={`mailto:${r.correo}`} className="underline">{r.correo}</a>],
              ["Ciudad", r.ciudad],
              ["Instalación", labelOf("instalacion", r.instalacion)],
              ["Puestos aproximados", r.puestos],
              ["Necesidad", r.descripcion],
            ]} />
            <div className="mt-6 border-t border-line pt-5"><RecordControls kind="cotizaciones" id={r.id} estado={r.estado} name={r.nombre} states={quoteStatus} /></div>
          </RecordRow>
        ))}
      </ul>
      <Pagination total={total} page={page} query={query} />
    </>
  );
}
