import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { PAGE_SIZE, type Application, type Filter, type Kind, type NewApplication, type NewQuote, type Page, type Quote, type Store } from "./types";

type Row<T> = T & { ip_hash: string | null; politica_version: string };
type Data = { postulaciones: Row<Application>[]; cotizaciones: Row<Quote>[]; ocultos: string[] };

/** Almacenamiento en disco para desarrollo. No cifra ni escala: no usar con datos reales. */
export function localStore(dir = path.join(process.cwd(), ".data")): Store {
  const file = path.join(dir, "db.json");
  let queue: Promise<unknown> = Promise.resolve();

  const read = async (): Promise<Data> => {
    try {
      return JSON.parse(await readFile(file, "utf8"));
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return { postulaciones: [], cotizaciones: [], ocultos: [] };
      throw e;
    }
  };
  // Las escrituras van en fila para que dos envíos simultáneos no se pisen.
  const mutate = <T>(fn: (d: Data) => T | Promise<T>): Promise<T> => {
    const run = queue.then(async () => {
      const data = await read();
      const result = await fn(data);
      await mkdir(dir, { recursive: true });
      await writeFile(`${file}.tmp`, JSON.stringify(data, null, 2));
      await rename(`${file}.tmp`, file);
      return result;
    });
    queue = run.catch(() => {});
    return run;
  };
  const meta = () => ({ id: randomUUID(), created_at: new Date().toISOString(), estado: "nuevo" });
  const paginate = <T extends { estado: string }>(rows: T[], f: Filter, name: (r: T) => string): Page<T> => {
    const q = f.q?.toLowerCase();
    const found = rows.filter((r) => (!f.estado || r.estado === f.estado) && (!q || name(r).toLowerCase().includes(q)));
    return { total: found.length, rows: found.reverse().slice((f.page - 1) * PAGE_SIZE, f.page * PAGE_SIZE) };
  };

  return {
    async createApplication(input: NewApplication, pdf) {
      const m = meta();
      const cv_path = `${m.id}.pdf`;
      await mkdir(path.join(dir, "cv"), { recursive: true });
      await writeFile(path.join(dir, "cv", cv_path), pdf);
      await mutate((d) => void d.postulaciones.push({ ...input, ...m, cv_path }));
      return m.id;
    },
    async createQuote(input: NewQuote) {
      const m = meta();
      await mutate((d) => void d.cotizaciones.push({ ...input, ...m }));
      return m.id;
    },
    async countRecent(kind, ipHash, since) {
      return (await read())[kind].filter((r) => r.ip_hash === ipHash && r.created_at >= since.toISOString()).length;
    },
    async listApplications(f) {
      const rows = (await read()).postulaciones.filter((r) => !f.cargo || r.cargo === f.cargo);
      return paginate(rows, f, (r) => r.nombres);
    },
    async listQuotes(f) {
      return paginate((await read()).cotizaciones, f, (r) => r.nombre);
    },
    async countNew(kind) {
      return (await read())[kind].filter((r) => r.estado === "nuevo").length;
    },
    setStatus: (kind, id, estado) =>
      mutate((d) => {
        const row = (d[kind] as { id: string; estado: string }[]).find((r) => r.id === id);
        if (row) row.estado = estado;
      }),
    remove: (kind: Kind, id) =>
      mutate(async (d) => {
        const cv = kind === "postulaciones" ? d.postulaciones.find((r) => r.id === id)?.cv_path : undefined;
        if (cv) await rm(path.join(dir, "cv", cv), { force: true });
        if (kind === "postulaciones") d.postulaciones = d.postulaciones.filter((r) => r.id !== id);
        else d.cotizaciones = d.cotizaciones.filter((r) => r.id !== id);
      }),
    async readCv(id) {
      const row = (await read()).postulaciones.find((r) => r.id === id);
      return row ? { bytes: await readFile(path.join(dir, "cv", row.cv_path)), nombres: row.nombres } : null;
    },
    async hiddenCatalog() {
      return new Set((await read()).ocultos);
    },
    setCatalog: (kind, slug, activo) =>
      mutate((d) => {
        const key = `${kind}:${slug}`;
        d.ocultos = d.ocultos.filter((k) => k !== key).concat(activo ? [] : [key]);
      }),
  };
}
