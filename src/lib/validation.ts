import { z } from "zod";
import { options, type OptionKey } from "./options";

/** Los nombres de campo coinciden con el `name` del formulario y la columna en la base. */

// Vercel limita el cuerpo de la petición a 4,5 MB; 4 MB deja espacio a los demás campos.
export const MAX_PDF_BYTES = 4 * 1024 * 1024;
export const MIN_AGE = 18;

const text = (min: number, max: number, message: string) =>
  z.string({ error: message }).trim().min(min, message).max(max, `Usa máximo ${max} caracteres.`);
const optionalText = (max: number) => z.string().trim().max(max, `Usa máximo ${max} caracteres.`).default("");
const choice = (key: OptionKey) =>
  z.string({ error: "Elige una opción." }).refine((v) => options[key].some(([o]) => o === v), "Elige una opción.");
const email = z.string({ error: "Escribe tu correo." }).trim().toLowerCase().max(160, "El correo es demasiado largo.")
  .pipe(z.email("Escribe un correo válido, como nombre@dominio.com."));
const consent = z.literal("on", { error: "Necesitamos tu autorización para recibir tus datos." });

const digits = (v: string) => v.replace(/[\s().-]/g, "");
const mobile = z.string({ error: "Escribe tu celular." }).transform((v) => digits(v).replace(/^\+?57(?=3\d{9}$)/, ""))
  .refine((v) => /^3\d{9}$/.test(v), "Escribe los 10 dígitos del celular, sin indicativo.");
const phone = z.string({ error: "Escribe un teléfono." }).transform(digits)
  .refine((v) => /^\+?\d{7,15}$/.test(v), "Escribe un teléfono válido, solo con números.");

export function ageOn(birth: string, now = new Date()) {
  const [y, m, d] = birth.split("-").map(Number);
  const before = now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d);
  return now.getFullYear() - y - (before ? 1 : 0);
}

export const applicationSchema = z.object({
  nombres: text(5, 120, "Escribe tus nombres y apellidos."),
  tipo_documento: choice("tipo_documento"),
  numero_documento: z.string({ error: "Escribe tu número de documento." }).transform((v) => v.replace(/[\s.]/g, "").toUpperCase())
    .refine((v) => /^[A-Z0-9]{5,20}$/.test(v), "Escribe el número sin puntos ni espacios."),
  fecha_nacimiento: z.iso.date("Escribe tu fecha de nacimiento.")
    .refine((v) => ageOn(v) >= MIN_AGE, `Debes tener al menos ${MIN_AGE} años para postularte.`)
    .refine((v) => ageOn(v) <= 90, "Revisa el año de nacimiento."),
  ciudad: text(2, 80, "Escribe tu ciudad de residencia."),
  direccion: text(5, 160, "Escribe tu dirección."),
  celular: mobile,
  correo: email,
  cargo: choice("cargo"),
  nivel_educativo: choice("nivel_educativo"),
  experiencia_laboral: text(3, 2000, "Cuéntanos tu experiencia. Si es tu primer empleo, escríbelo aquí."),
  tiempo_experiencia: choice("tiempo_experiencia"),
  formacion: optionalText(1000),
  acreditaciones: choice("acreditaciones"),
  disponibilidad: choice("disponibilidad"),
  acepta_datos: consent,
});

export const quoteSchema = z.object({
  nombre: text(2, 120, "Escribe el nombre de la empresa o persona."),
  contacto: text(3, 120, "Escribe con quién nos comunicamos."),
  correo: email,
  telefono: phone,
  ciudad: text(2, 80, "Escribe la ciudad."),
  servicio: choice("servicio"),
  instalacion: choice("instalacion"),
  puestos: z.string().trim().default("").refine((v) => v === "" || (/^\d{1,4}$/.test(v) && Number(v) > 0), "Escribe un número mayor que cero o deja el campo vacío.")
    .transform((v) => (v === "" ? null : Number(v))),
  descripcion: text(10, 2000, "Cuéntanos en una o dos frases qué necesitas proteger."),
  acepta_datos: consent,
});

export type ApplicationInput = Omit<z.output<typeof applicationSchema>, "acepta_datos">;
export type QuoteInput = Omit<z.output<typeof quoteSchema>, "acepta_datos">;
export type FieldErrors = Record<string, string>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) out[String(issue.path[0])] ??= issue.message;
  return out;
}

/** Revisión rápida en el navegador; el servidor además comprueba el contenido. */
export function checkPdf(file: { name: string; size: number } | null | undefined) {
  if (!file || !file.size) return "Adjunta tu hoja de vida en PDF.";
  if (!/\.pdf$/i.test(file.name)) return "El archivo debe ser un PDF.";
  if (file.size > MAX_PDF_BYTES) return "El PDF pesa más de 4 MB. Comprímelo e inténtalo de nuevo.";
  return null;
}

/** Un PDF real empieza por "%PDF-", sin importar la extensión o el tipo declarado. */
export const looksLikePdf = (bytes: Uint8Array) => new TextDecoder("latin1").decode(bytes.subarray(0, 5)) === "%PDF-";
