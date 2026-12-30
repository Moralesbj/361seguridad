import { mkdtemp, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { localStore } from "@/lib/store/local";
import type { Store } from "@/lib/store/types";
import { applicationSchema, quoteSchema } from "@/lib/validation";
import { application, quote } from "./fixtures";

let dir: string;
let store: Store;
beforeEach(async () => { dir = await mkdtemp(path.join(os.tmpdir(), "s361-")); store = localStore(dir); });
afterEach(() => rm(dir, { recursive: true, force: true }));

const trace = { ip_hash: "abc", politica_version: "v1" };
const pdf = new TextEncoder().encode("%PDF-1.4 prueba");
const app = (nombres = application.nombres) => ({ ...applicationSchema.parse({ ...application, nombres }), ...trace });

it("guarda, filtra, cambia de estado y elimina junto con la hoja de vida", async () => {
  const id = await store.createApplication(app(), pdf);
  await store.createApplication(app("Beto Prueba"), pdf);
  expect((await store.listApplications({ page: 1 })).rows.map((r) => r.nombres)).toEqual(["Beto Prueba", "Ana Prueba"]);
  expect((await store.listApplications({ page: 1, q: "ana" })).total).toBe(1);
  expect((await store.listApplications({ page: 1, cargo: "escolta" })).total).toBe(0);
  expect(Buffer.from((await store.readCv(id))!.bytes).toString()).toBe("%PDF-1.4 prueba");
  await store.setStatus("postulaciones", id, "entrevista");
  expect(await store.countNew("postulaciones")).toBe(1);
  await store.remove("postulaciones", id);
  expect(await store.readCv(id)).toBeNull();
  expect(await readdir(path.join(dir, "cv"))).toHaveLength(1);
});

it("no pierde envíos simultáneos y los cuenta por origen", async () => {
  const input = { ...quoteSchema.parse(quote), ...trace };
  await Promise.all(Array.from({ length: 25 }, () => store.createQuote(input)));
  expect(await store.countRecent("cotizaciones", "abc", new Date(Date.now() - 60_000))).toBe(25);
  const second = await store.listQuotes({ page: 2 });
  expect([second.total, second.rows.length]).toEqual([25, 5]);
});

it("oculta y vuelve a mostrar elementos del catálogo", async () => {
  await store.setCatalog("vacante", "escolta", false);
  expect([...(await store.hiddenCatalog())]).toEqual(["vacante:escolta"]);
  await store.setCatalog("vacante", "escolta", true);
  expect((await store.hiddenCatalog()).size).toBe(0);
});
