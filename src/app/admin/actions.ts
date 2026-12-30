"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { jobs } from "@/content/jobs";
import { services } from "@/content/services";
import { requireAdmin, signIn, signOut } from "@/lib/auth";
import { applicationStatus, quoteStatus } from "@/lib/options";
import type { Kind } from "@/lib/store/types";

export async function login(_prev: string, form: FormData) {
  const ok = await signIn(String(form.get("correo") ?? "").trim(), String(form.get("clave") ?? ""));
  if (!ok) return "El correo o la contraseña no son correctos, o la cuenta no tiene acceso al panel.";
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin/ingresar");
}

// Los argumentos llegan del navegador: se validan aunque TypeScript los tipe.
const UUID = /^[0-9a-f-]{36}$/;
const isKind = (k: string): k is Kind => k === "postulaciones" || k === "cotizaciones";

export async function changeStatus(kind: Kind, id: string, estado: string) {
  const { store } = await requireAdmin();
  const allowed = kind === "postulaciones" ? applicationStatus : quoteStatus;
  if (!isKind(kind) || !UUID.test(id) || !allowed.some(([v]) => v === estado)) throw new Error("Datos no válidos");
  await store.setStatus(kind, id, estado);
  revalidatePath("/admin", "layout");
}

export async function removeRecord(kind: Kind, id: string) {
  const { store } = await requireAdmin();
  if (!isKind(kind) || !UUID.test(id)) throw new Error("Datos no válidos");
  await store.remove(kind, id);
  revalidatePath("/admin", "layout");
}

export async function toggleCatalog(form: FormData) {
  const { store } = await requireAdmin();
  const kind = form.get("tipo");
  const slug = String(form.get("slug"));
  const list = kind === "servicio" ? services : kind === "vacante" ? jobs : [];
  if ((kind !== "servicio" && kind !== "vacante") || !list.some((x) => x.slug === slug)) throw new Error("Datos no válidos");
  await store.setCatalog(kind, slug, form.get("activo") === "1");
  revalidatePath("/", "layout");
}
