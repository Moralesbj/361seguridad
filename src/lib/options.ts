import { jobs } from "@/content/jobs";
import { services } from "@/content/services";

type Option = readonly [value: string, label: string];

export const options = {
  tipo_documento: [["CC", "Cédula de ciudadanía"], ["CE", "Cédula de extranjería"], ["PPT", "Permiso por protección temporal"], ["PA", "Pasaporte"]],
  cargo: jobs.map((j) => [j.slug, j.title] as const),
  nivel_educativo: [["primaria", "Primaria"], ["bachiller", "Bachillerato"], ["tecnico", "Técnico"], ["tecnologo", "Tecnólogo"], ["profesional", "Profesional"], ["posgrado", "Posgrado"]],
  tiempo_experiencia: [["sin", "Sin experiencia"], ["menos-1", "Menos de 1 año"], ["1-3", "De 1 a 3 años"], ["3-5", "De 3 a 5 años"], ["mas-5", "Más de 5 años"]],
  acreditaciones: [["vigentes", "Vigentes"], ["tramite", "En trámite o renovación"], ["vencidas", "Vencidas"], ["no-tengo", "No tengo"], ["no-aplica", "No aplica para el cargo"]],
  disponibilidad: [["inmediata", "Inmediata"], ["15-dias", "En 15 días"], ["30-dias", "En 30 días"], ["turnos", "Solo por turnos o fines de semana"]],
  servicio: [...services.map((s) => [s.slug, s.title] as const), ["asesoria", "No estoy seguro, necesito orientación"]],
  instalacion: [["residencial", "Conjunto o edificio residencial"], ["comercial", "Local o centro comercial"], ["oficina", "Empresa u oficina"], ["bodega", "Bodega o centro logístico"], ["obra", "Obra de construcción"], ["educativa", "Institución educativa"], ["industrial", "Instalación industrial"], ["evento", "Evento o espacio especial"], ["otra", "Otra"]],
} satisfies Record<string, readonly Option[]>;

export type OptionKey = keyof typeof options;

export const labelOf = (key: OptionKey, value: string) =>
  (options[key] as readonly Option[]).find(([v]) => v === value)?.[1] ?? value;

export const applicationStatus: readonly Option[] = [["nuevo", "Nueva"], ["en_revision", "En revisión"], ["entrevista", "Entrevista"], ["contratado", "Contratada"], ["descartado", "Descartada"]];
export const quoteStatus: readonly Option[] = [["nuevo", "Nueva"], ["contactado", "Contactado"], ["propuesta", "Propuesta enviada"], ["cerrado", "Cerrada"]];
