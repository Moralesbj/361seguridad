import type { ApplicationInput, QuoteInput } from "@/lib/validation";

type Meta = { id: string; created_at: string; estado: string };
type Trace = { ip_hash: string | null; politica_version: string };

export type Application = ApplicationInput & Meta & { cv_path: string };
export type Quote = QuoteInput & Meta;
export type NewApplication = ApplicationInput & Trace;
export type NewQuote = QuoteInput & Trace;

export type Kind = "postulaciones" | "cotizaciones";
export type CatalogKind = "servicio" | "vacante";
export type Filter = { estado?: string; cargo?: string; q?: string; page: number };
export type Page<T> = { rows: T[]; total: number };
export const PAGE_SIZE = 20;

export interface Store {
  createApplication(input: NewApplication, pdf: Uint8Array): Promise<string>;
  createQuote(input: NewQuote): Promise<string>;
  /** Envíos desde la misma IP a partir de `since`. */
  countRecent(kind: Kind, ipHash: string, since: Date): Promise<number>;
  listApplications(filter: Filter): Promise<Page<Application>>;
  listQuotes(filter: Filter): Promise<Page<Quote>>;
  countNew(kind: Kind): Promise<number>;
  setStatus(kind: Kind, id: string, estado: string): Promise<void>;
  /** Borra el registro y, si es una postulación, también su hoja de vida. */
  remove(kind: Kind, id: string): Promise<void>;
  readCv(id: string): Promise<{ bytes: Uint8Array; nombres: string } | null>;
  /** Elementos ocultos del catálogo, como "vacante:escolta". */
  hiddenCatalog(): Promise<Set<string>>;
  setCatalog(kind: CatalogKind, slug: string, activo: boolean): Promise<void>;
}
