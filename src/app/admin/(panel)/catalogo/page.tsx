import { toggleCatalog } from "@/app/admin/actions";
import { jobs } from "@/content/jobs";
import { services } from "@/content/services";
import { requireAdmin } from "@/lib/auth";

export default async function CatalogPage() {
  const { store } = await requireAdmin();
  const hidden = await store.hiddenCatalog();
  const groups = [
    { kind: "vacante", title: "Vacantes", on: "Abierta", off: "Cerrada", hide: "Cerrar", show: "Abrir", items: jobs },
    { kind: "servicio", title: "Servicios", on: "Visible", off: "Oculto", hide: "Ocultar", show: "Mostrar", items: services },
  ];
  return (
    <>
      <h1 className="text-3xl text-night">Vacantes y servicios</h1>
      <p className="mt-3 max-w-2xl">Decide qué se muestra en el sitio. Una vacante cerrada desaparece del portal y deja de recibir postulaciones.</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        {groups.map((g) => (
          <section key={g.kind}>
            <h2 className="mb-3 text-xl text-night">{g.title}</h2>
            <ul className="divide-y divide-line overflow-hidden rounded-xl bg-white">
              {g.items.map((item) => {
                const active = !hidden.has(`${g.kind}:${item.slug}`);
                return (
                  <li key={item.slug} className="flex items-center gap-4 p-4 sm:px-6">
                    <span className="flex-1"><span className="block font-bold text-night">{item.title}</span><span className={active ? "text-deep" : ""}>{active ? g.on : g.off}</span></span>
                    <form action={toggleCatalog}>
                      <input type="hidden" name="tipo" value={g.kind} /><input type="hidden" name="slug" value={item.slug} /><input type="hidden" name="activo" value={active ? "0" : "1"} />
                      <button aria-label={`${active ? g.hide : g.show} ${item.title}`} className="min-h-11 rounded-full border border-line px-5 font-bold text-night transition hover:border-electric hover:text-deep">{active ? g.hide : g.show}</button>
                    </form>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
