import "server-only";
import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import type { FieldErrors } from "./validation";
import type { Kind, Store } from "./store/types";

const HOURLY_LIMIT = 5;
const MIN_FILL_MS = 3000;

export type SubmitResponse = { ok: true } | { ok: false; message: string; errors?: FieldErrors };

export const fail = (status: number, message: string, errors?: FieldErrors) =>
  NextResponse.json<SubmitResponse>({ ok: false, message, errors }, { status });
export const done = () => NextResponse.json<SubmitResponse>({ ok: true }, { status: 201 });

/** Rechaza peticiones hechas desde otro sitio web. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  return !origin || URL.parse(origin)?.host === req.headers.get("host");
}

/** Campo trampa lleno o formulario enviado en menos de tres segundos. */
export function looksAutomated(form: FormData) {
  return Boolean(form.get("sitio_web")) || !(Number(form.get("ms")) >= MIN_FILL_MS);
}

/** Se guarda un HMAC, nunca la IP. Sin secreto o sin IP no hay límite por origen. */
export function hashIp(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip");
  const secret = process.env.IP_HASH_SECRET;
  return ip && secret ? createHmac("sha256", secret).update(ip).digest("hex") : null;
}

export async function overLimit(store: Store, kind: Kind, ipHash: string | null) {
  if (!ipHash) return false;
  return (await store.countRecent(kind, ipHash, new Date(Date.now() - 3600_000))) >= HOURLY_LIMIT;
}

export const messages = {
  automated: "No pudimos verificar el envío. Espera unos segundos y vuelve a intentarlo.",
  limit: "Recibimos varios envíos desde tu conexión. Inténtalo de nuevo en una hora.",
  invalid: "Revisa los campos marcados.",
  unavailable: "En este momento no podemos recibir solicitudes por este medio. Tus datos no se enviaron; inténtalo más tarde.",
};
