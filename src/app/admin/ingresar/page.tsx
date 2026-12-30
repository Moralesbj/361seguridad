import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/ui/Logo";
import { Ring } from "@/components/ui/Ring";
import { currentAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");
  return (
    <main className="on-dark relative isolate grid min-h-svh place-items-center overflow-hidden bg-night p-5">
      <Ring className="absolute top-1/2 left-1/2 -z-10 w-[56rem] -translate-1/2 text-corporate/40" />
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo size={64} priority /></div>
        <div className="rounded-2xl bg-white p-7 sm:p-9">
          <h1 className="text-2xl text-night">Panel administrativo</h1>
          {getStore() ? <LoginForm /> : <p className="mt-4 leading-relaxed">Falta conectar la base de datos. Configura las variables de Supabase que indica el archivo README.</p>}
        </div>
      </div>
    </main>
  );
}
