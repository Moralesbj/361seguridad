import { after } from "next/server";
import { company } from "@/config/company";
import { notifyAdmin } from "@/lib/notify";
import { labelOf } from "@/lib/options";
import { getHiddenCatalog, getStore } from "@/lib/store";
import { done, fail, hashIp, looksAutomated, messages, overLimit, sameOrigin } from "@/lib/submissions";
import { applicationSchema, checkPdf, fieldErrors, looksLikePdf, MAX_PDF_BYTES } from "@/lib/validation";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, messages.automated);
  if (Number(req.headers.get("content-length")) > MAX_PDF_BYTES + 100_000) {
    return fail(413, messages.invalid, { cv: "El PDF pesa más de 4 MB. Comprímelo e inténtalo de nuevo." });
  }
  const form = await req.formData().catch(() => null);
  if (!form) return fail(400, messages.invalid);
  if (looksAutomated(form)) return fail(400, messages.automated);

  const cv = form.get("cv");
  const file = cv instanceof File ? cv : null;
  const parsed = applicationSchema.safeParse(Object.fromEntries([...form].filter(([, v]) => typeof v === "string")));
  const errors = parsed.success ? {} : fieldErrors(parsed.error);
  const cvError = checkPdf(file);
  if (cvError) errors.cv = cvError;
  if (!parsed.success || !file || cvError) return fail(422, messages.invalid, errors);

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!looksLikePdf(bytes)) return fail(422, messages.invalid, { cv: "El archivo no es un PDF válido. Expórtalo de nuevo como PDF." });

  const store = getStore();
  if (!store) return fail(503, messages.unavailable);
  const { acepta_datos: _consent, ...input } = parsed.data;
  if ((await getHiddenCatalog()).has(`vacante:${input.cargo}`)) {
    return fail(422, messages.invalid, { cargo: "Esta vacante ya no está disponible. Elige otra." });
  }
  try {
    const ip_hash = hashIp(req);
    if (await overLimit(store, "postulaciones", ip_hash)) return fail(429, messages.limit);
    await store.createApplication({ ...input, ip_hash, politica_version: company.policyVersion }, bytes);
  } catch (e) {
    console.error("Error al guardar la postulación", e);
    return fail(503, messages.unavailable);
  }
  // Sin datos de contacto ni documento: esos solo se consultan dentro del panel.
  after(() => notifyAdmin(`Nueva postulación: ${labelOf("cargo", input.cargo)}`, [`${input.nombres} se postuló desde ${input.ciudad}.`], "/admin"));
  return done();
}
