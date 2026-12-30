import { Download } from "lucide-react";
import { RecordControls } from "@/components/admin/RecordControls";
import { Details, Filters, Pagination, readFilter, RecordRow } from "@/components/admin/RecordList";
import { requireAdmin } from "@/lib/auth";
import { applicationStatus, labelOf, options } from "@/lib/options";
import { ageOn } from "@/lib/validation";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ApplicationsPage({ searchParams }: Props) {
  const { store } = await requireAdmin();
  const filter = await readFilter(searchParams);
  const { rows, total } = await store.listApplications(filter);
  const { page, ...query } = filter;
  return (
    <>
      <h1 className="text-3xl text-night">Postulaciones</h1>
      <Filters q={filter.q} placeholder="Buscar por nombre" selects={[
        { name: "estado", label: "Estado", all: "Todos los estados", value: filter.estado, options: applicationStatus },
        { name: "cargo", label: "Cargo", all: "Todos los cargos", value: filter.cargo, options: options.cargo },
      ]} />
      <p className="mt-6 mb-3" role="status">{total === 1 ? "1 postulación" : `${total} postulaciones`}</p>
      {rows.length === 0 && <p className="rounded-xl bg-white p-8">No hay postulaciones con estos filtros. Las nuevas aparecerán aquí cuando alguien envíe el formulario.</p>}
      <ul className="overflow-hidden rounded-xl">
        {rows.map((r) => (
          <RecordRow key={r.id} title={r.nombres} subtitle={labelOf("cargo", r.cargo)} date={r.created_at} fresh={r.estado === "nuevo"} status={applicationStatus.find(([v]) => v === r.estado)?.[1] ?? r.estado}>
            <Details items={[
              ["Documento", `${labelOf("tipo_documento", r.tipo_documento)} ${r.numero_documento}`],
              ["Fecha de nacimiento", `${r.fecha_nacimiento} (${ageOn(r.fecha_nacimiento)} años)`],
              ["Celular", <a key="c" href={`tel:${r.celular}`} className="underline">{r.celular}</a>],
              ["Correo", <a key="m" href={`mailto:${r.correo}`} className="underline">{r.correo}</a>],
              ["Ciudad", r.ciudad],
              ["Dirección", r.direccion],
              ["Nivel educativo", labelOf("nivel_educativo", r.nivel_educativo)],
              ["Experiencia en seguridad", labelOf("tiempo_experiencia", r.tiempo_experiencia)],
              ["Acreditaciones", labelOf("acreditaciones", r.acreditaciones)],
              ["Disponibilidad", labelOf("disponibilidad", r.disponibilidad)],
              ["Experiencia laboral", r.experiencia_laboral],
              ["Formación", r.formacion],
            ]} />
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
              <a href={`/api/admin/cv/${r.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-deep px-5 font-bold text-white transition hover:bg-night"><Download size={18} aria-hidden="true" />Descargar hoja de vida</a>
              <RecordControls kind="postulaciones" id={r.id} estado={r.estado} name={r.nombres} states={applicationStatus} />
            </div>
          </RecordRow>
        ))}
      </ul>
      <Pagination total={total} page={page} query={query} />
    </>
  );
}
