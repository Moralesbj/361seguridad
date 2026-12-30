import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, expect, it } from "vitest";
import { applicationStatus, quoteStatus } from "@/lib/options";
import { applicationSchema, quoteSchema } from "@/lib/validation";
import { application, quote } from "./fixtures";

/** Ejecuta la migración en un Postgres real, con lo mínimo de Supabase simulado. */
let db: PGlite;
beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users (id uuid primary key);
    create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;`);
  await db.exec(await readFile("supabase/migrations/0001_init.sql", "utf8"));
});

const insert = (table: string, row: Record<string, unknown>) => {
  const k = Object.keys(row);
  return db.query(`insert into ${table} (${k.join()}) values (${k.map((_, i) => `$${i + 1}`).join()})`, Object.values(row));
};
const strip = ({ acepta_datos: _, ...rest }: Record<string, unknown>) => rest;

it("acepta exactamente las columnas que envía la aplicación", async () => {
  await db.exec("set role service_role");
  await insert("postulaciones", { ...strip(applicationSchema.parse(application)), cv_path: "a.pdf", ip_hash: null, politica_version: "v1" });
  await insert("cotizaciones", { ...strip(quoteSchema.parse(quote)), ip_hash: "x", politica_version: "v1" });
  for (const [v] of applicationStatus) await db.query("update postulaciones set estado = $1", [v]);
  for (const [v] of quoteStatus) await db.query("update cotizaciones set estado = $1", [v]);
  await expect(db.query("update cotizaciones set estado = 'otro'")).rejects.toThrow();
  await db.exec("reset role");
});

it.each(["anon", "authenticated"])("niega todo acceso al rol %s", async (role) => {
  await db.exec(`set role ${role}`);
  for (const t of ["postulaciones", "cotizaciones", "catalogo", "administradores"]) {
    await expect(db.query(`select * from ${t}`)).rejects.toThrow(/permission denied/);
    await expect(db.query(`delete from ${t}`)).rejects.toThrow(/permission denied/);
  }
  await db.exec("reset role");
});

it("crea el bucket de hojas de vida como privado", async () => {
  expect((await db.query("select public from storage.buckets")).rows).toEqual([{ public: false }]);
});
