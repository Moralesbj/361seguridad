import "server-only";
import { localStore } from "./local";
import { supabaseStore } from "./supabase";
import type { Store } from "./types";

const { SUPABASE_URL, SUPABASE_SECRET_KEY, LOCAL_STORE, LOCAL_STORE_DIR } = process.env;

export const usingSupabase = Boolean(SUPABASE_URL && SUPABASE_SECRET_KEY);
export const usingLocal = !usingSupabase && LOCAL_STORE === "1";

let store: Store | null = null;

/** `null` cuando no hay almacenamiento configurado: el formulario lo avisa en vez de perder datos. */
export function getStore(): Store | null {
  store ??= usingSupabase ? supabaseStore(SUPABASE_URL!, SUPABASE_SECRET_KEY!) : usingLocal ? localStore(LOCAL_STORE_DIR || undefined) : null;
  return store;
}

/** El sitio público sigue en pie aunque la base no responda: muestra el catálogo completo. */
export async function getHiddenCatalog(): Promise<Set<string>> {
  try {
    return (await getStore()?.hiddenCatalog()) ?? new Set();
  } catch (e) {
    console.error("No se pudo leer el catálogo", e);
    return new Set();
  }
}

export const closedJobs = (hidden: Set<string>) =>
  [...hidden].filter((k) => k.startsWith("vacante:")).map((k) => k.slice("vacante:".length));
