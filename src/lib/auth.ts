import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getStore, usingLocal, usingSupabase } from "./store";

const LOCAL_COOKIE = "local_admin";
const LOCAL_HOURS = 8;

async function supabaseAuth() {
  const jar = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => jar.set(name, value, { ...options, httpOnly: true }));
        } catch {
          // Un Server Component no puede escribir cookies; proxy.ts renueva la sesión.
        }
      },
    },
  });
}

async function isAdmin(userId: string) {
  const db = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, { auth: { persistSession: false } });
  const { data } = await db.from("administradores").select("user_id").eq("user_id", userId).maybeSingle();
  return Boolean(data);
}

const sign = (value: string) => createHmac("sha256", `local:${process.env.LOCAL_ADMIN_PASSWORD}`).update(value).digest("hex");
const equal = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => createHmac("sha256", "cmp").update(v).digest());
  return timingSafeEqual(x, y);
};

/** Correo del administrador con sesión válida, o `null`. */
export async function currentAdmin(): Promise<string | null> {
  if (usingSupabase) {
    const { data } = await (await supabaseAuth()).auth.getUser();
    return data.user && (await isAdmin(data.user.id)) ? (data.user.email ?? "Administrador") : null;
  }
  if (usingLocal && process.env.LOCAL_ADMIN_PASSWORD) {
    const [expires, signature] = ((await cookies()).get(LOCAL_COOKIE)?.value ?? "").split(".");
    if (signature && Number(expires) > Date.now() && equal(signature, sign(expires))) return process.env.LOCAL_ADMIN_EMAIL ?? "Administrador";
  }
  return null;
}

/** Toda página o acción del panel empieza por aquí. */
export async function requireAdmin() {
  const email = await currentAdmin();
  const store = getStore();
  if (!email || !store) redirect("/admin/ingresar");
  return { email, store };
}

export async function signIn(email: string, password: string): Promise<boolean> {
  if (usingSupabase) {
    const supabase = await supabaseAuth();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return false;
    if (await isAdmin(data.user.id)) return true;
    await supabase.auth.signOut();
    return false;
  }
  const { LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_PASSWORD } = process.env;
  if (!usingLocal || !LOCAL_ADMIN_EMAIL || !LOCAL_ADMIN_PASSWORD) return false;
  if (!equal(email.toLowerCase(), LOCAL_ADMIN_EMAIL.toLowerCase()) || !equal(password, LOCAL_ADMIN_PASSWORD)) return false;
  const expires = String(Date.now() + LOCAL_HOURS * 3600_000);
  (await cookies()).set(LOCAL_COOKIE, `${expires}.${sign(expires)}`, { httpOnly: true, sameSite: "lax", path: "/", maxAge: LOCAL_HOURS * 3600 });
  return true;
}

export async function signOut() {
  if (usingSupabase) await (await supabaseAuth()).auth.signOut();
  else (await cookies()).delete(LOCAL_COOKIE);
}
