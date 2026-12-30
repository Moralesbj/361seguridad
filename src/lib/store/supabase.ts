import "server-only";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { PAGE_SIZE, type Application, type Filter, type Quote, type Store } from "./types";

const BUCKET = "hojas-de-vida";
const APPLICATION_COLUMNS =
  "id,created_at,estado,cv_path,nombres,tipo_documento,numero_documento,fecha_nacimiento,ciudad,direccion,celular,correo,cargo,nivel_educativo,experiencia_laboral,tiempo_experiencia,formacion,acreditaciones,disponibilidad";
const QUOTE_COLUMNS = "id,created_at,estado,nombre,contacto,correo,telefono,ciudad,servicio,instalacion,puestos,descripcion";

/**
 * Usa la clave secreta, que omite RLS: solo puede importarse desde el servidor y
 * quien llame a las lecturas debe haber comprobado antes que hay un administrador.
 */
export function supabaseStore(url: string, secretKey: string): Store {
  const db = createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const check = (error: { message: string } | null) => {
    if (error) throw new Error(`Supabase: ${error.message}`);
  };
  const like = (q: string) => `%${q.replace(/[\\%_]/g, "\\$&")}%`;
  const range = (f: Filter) => [(f.page - 1) * PAGE_SIZE, f.page * PAGE_SIZE - 1] as const;

  return {
    async createApplication(input, pdf) {
      const id = randomUUID();
      const cv_path = `${id}.pdf`;
      const upload = await db.storage.from(BUCKET).upload(cv_path, pdf, { contentType: "application/pdf" });
      check(upload.error);
      const { error } = await db.from("postulaciones").insert({ ...input, id, cv_path });
      if (error) await db.storage.from(BUCKET).remove([cv_path]); // no dejar hojas de vida huérfanas
      check(error);
      return id;
    },
    async createQuote(input) {
      const id = randomUUID();
      check((await db.from("cotizaciones").insert({ ...input, id })).error);
      return id;
    },
    async countRecent(kind, ipHash, since) {
      const { count, error } = await db.from(kind).select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since.toISOString());
      check(error);
      return count ?? 0;
    },
    async listApplications(f) {
      let q = db.from("postulaciones").select(APPLICATION_COLUMNS, { count: "exact" });
      if (f.estado) q = q.eq("estado", f.estado);
      if (f.cargo) q = q.eq("cargo", f.cargo);
      if (f.q) q = q.ilike("nombres", like(f.q));
      const { data, count, error } = await q.order("created_at", { ascending: false }).range(...range(f));
      check(error);
      return { rows: (data ?? []) as Application[], total: count ?? 0 };
    },
    async listQuotes(f) {
      let q = db.from("cotizaciones").select(QUOTE_COLUMNS, { count: "exact" });
      if (f.estado) q = q.eq("estado", f.estado);
      if (f.q) q = q.ilike("nombre", like(f.q));
      const { data, count, error } = await q.order("created_at", { ascending: false }).range(...range(f));
      check(error);
      return { rows: (data ?? []) as Quote[], total: count ?? 0 };
    },
    async countNew(kind) {
      const { count, error } = await db.from(kind).select("id", { count: "exact", head: true }).eq("estado", "nuevo");
      check(error);
      return count ?? 0;
    },
    async setStatus(kind, id, estado) {
      check((await db.from(kind).update({ estado }).eq("id", id)).error);
    },
    async remove(kind, id) {
      if (kind === "postulaciones") {
        const { data, error } = await db.from(kind).select("cv_path").eq("id", id).maybeSingle();
        check(error);
        if (data) check((await db.storage.from(BUCKET).remove([data.cv_path])).error);
      }
      check((await db.from(kind).delete().eq("id", id)).error);
    },
    async readCv(id) {
      const { data, error } = await db.from("postulaciones").select("cv_path,nombres").eq("id", id).maybeSingle();
      check(error);
      if (!data) return null;
      const file = await db.storage.from(BUCKET).download(data.cv_path);
      check(file.error);
      return { bytes: new Uint8Array(await file.data!.arrayBuffer()), nombres: data.nombres };
    },
    async hiddenCatalog() {
      const { data, error } = await db.from("catalogo").select("tipo,slug").eq("activo", false);
      check(error);
      return new Set((data ?? []).map((r) => `${r.tipo}:${r.slug}`));
    },
    async setCatalog(tipo, slug, activo) {
      check((await db.from("catalogo").upsert({ tipo, slug, activo })).error);
    },
  };
}
