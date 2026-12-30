import { after } from "next/server";
import { company } from "@/config/company";
import { notifyAdmin } from "@/lib/notify";
import { labelOf } from "@/lib/options";
import { getStore } from "@/lib/store";
import { done, fail, hashIp, looksAutomated, messages, overLimit, sameOrigin } from "@/lib/submissions";
import { fieldErrors, quoteSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, messages.automated);
  if (Number(req.headers.get("content-length")) > 100_000) return fail(413, messages.invalid);
  const form = await req.formData().catch(() => null);
  if (!form) return fail(400, messages.invalid);
  if (looksAutomated(form)) return fail(400, messages.automated);

  const parsed = quoteSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(422, messages.invalid, fieldErrors(parsed.error));

  const store = getStore();
  if (!store) return fail(503, messages.unavailable);
  const { acepta_datos: _consent, ...input } = parsed.data;
  try {
    const ip_hash = hashIp(req);
    if (await overLimit(store, "cotizaciones", ip_hash)) return fail(429, messages.limit);
    await store.createQuote({ ...input, ip_hash, politica_version: company.policyVersion });
  } catch (e) {
    console.error("Error al guardar la cotización", e);
    return fail(503, messages.unavailable);
  }
  after(() =>
    notifyAdmin(
      `Nueva solicitud de cotización: ${labelOf("servicio", input.servicio)}`,
      [`${input.nombre} (${input.ciudad})`, `Contacto: ${input.contacto}, ${input.telefono}, ${input.correo}`, "", input.descripcion],
      "/admin/cotizaciones",
    ),
  );
  return done();
}
